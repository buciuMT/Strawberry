use std::{
    sync::Arc,
    time::{Duration, Instant},
};

use crate::context::{Config, Context};
use async_trait::async_trait;
use jsonwebtoken::{DecodingKey, jwk::JwkSet};
use strawberry_foundation::clock::Clock;
use tokio::sync::{Mutex, RwLock};

type DecodingKeys = Vec<(String, Arc<DecodingKey>)>;

#[async_trait]
pub trait JwksProvider: Clone + Send + Sync + 'static {
    async fn get_keys(&self) -> Result<DecodingKeys, Error>;
}

#[async_trait]
pub trait JwksStorage: Send + Sync + 'static {
    async fn get(&self, kid: &str) -> Result<Arc<DecodingKey>, Error>;
    async fn refresh(&self, force: bool) -> Result<(), Error>;
}

#[derive(Clone)]
pub struct HttpJwksProvider {
    url: reqwest::Url,
    client: reqwest::Client,
}

impl HttpJwksProvider {
    pub fn new(cfg: &impl Config) -> Result<Self, Error> {
        let client = reqwest::Client::builder()
            .timeout(cfg.jwks_http_timeout())
            .user_agent(format!(
                "{}/{}",
                env!("CARGO_PKG_NAME"),
                env!("CARGO_PKG_VERSION")
            ))
            .build()
            .map_err(Error::HttpClient)?;

        Ok(Self {
            url: cfg.jwks_url().clone(),
            client,
        })
    }

    #[tracing::instrument(skip(self))]
    pub async fn fetch(&self) -> Result<JwkSet, Error> {
        let response = self
            .client
            .get(self.url.clone())
            .send()
            .await
            .map_err(Error::FetchFailed)?;

        let status = response.status();
        if !status.is_success() {
            tracing::warn!(status = %status, "jwks.fetch.http_error");
            return Err(Error::HttpStatus(status));
        }

        response.json().await.map_err(Error::InvalidResponse)
    }
}

#[async_trait]
impl JwksProvider for HttpJwksProvider {
    #[tracing::instrument(skip(self))]
    async fn get_keys(&self) -> Result<DecodingKeys, Error> {
        let jwks = self.fetch().await?;

        Ok(jwks
            .keys
            .into_iter()
            .filter_map(|jwk| {
                let kid = jwk.common.key_id.clone()?;
                let key = DecodingKey::from_jwk(&jwk)
                    .inspect_err(
                        |err| tracing::warn!(kid = ?kid, error = ?err, "jwks.invalid_skipped"),
                    )
                    .ok()?;

                Some((kid, Arc::new(key)))
            })
            .collect())
    }
}

#[derive(Debug, Clone)]
struct Snapshot {
    keys: DecodingKeys,
    fetched_at: Instant,
    last_error_at: Option<Instant>,
}

impl Snapshot {
    fn empty(now: Instant) -> Self {
        Self {
            keys: Vec::new(),
            // Set far in past to force initial load
            fetched_at: now - Duration::from_secs(3600),
            last_error_at: None,
        }
    }

    fn find(&self, kid: &str) -> Option<Arc<DecodingKey>> {
        self.keys
            .iter()
            .find(|(k, _)| k == kid)
            .map(|(_, v)| v.clone())
    }

    fn age(&self, now: Instant) -> Duration {
        now.saturating_duration_since(self.fetched_at)
    }
}

#[derive(Debug, Clone)]
struct JwksCacheConfig {
    min_refresh_interval: Duration,
    backoff_duration: Duration,
}

#[derive(Clone)]
pub struct JwksCache<C: Context> {
    provider: C::Provider,
    clock: C::Clock,
    config: JwksCacheConfig,
    cache: Arc<RwLock<Arc<Snapshot>>>,
    refresh_lock: Arc<Mutex<()>>,
}

impl<C: Context> JwksCache<C> {
    pub fn new(provider: C::Provider, clock: C::Clock, config: &C::Config) -> Self {
        let now = clock.now();

        Self {
            clock,
            provider,
            config: JwksCacheConfig {
                min_refresh_interval: config.jwks_min_refresh_interval(),
                backoff_duration: config.jwks_backoff_duration(),
            },
            cache: Arc::new(RwLock::new(Arc::new(Snapshot::empty(now)))),
            refresh_lock: Arc::new(Mutex::new(())),
        }
    }

    fn should_refresh(&self, snapshot: &Snapshot, force: bool) -> bool {
        let now = self.clock.now();

        if force {
            let Some(last_err) = snapshot.last_error_at else {
                return true;
            };

            return now.saturating_duration_since(last_err) >= self.config.backoff_duration;
        }

        snapshot.age(now) >= self.config.min_refresh_interval
    }
}

#[async_trait]
impl<C: Context> JwksStorage for JwksCache<C> {
    #[tracing::instrument(skip_all)]
    async fn get(&self, kid: &str) -> Result<Arc<DecodingKey>, Error> {
        {
            let snapshot = self.cache.read().await;
            if let Some(key) = snapshot.find(kid) {
                return Ok(key);
            }

            if !self.should_refresh(&snapshot, true) {
                return Err(Error::UnkwnownKid);
            }
        }

        self.refresh(true).await?;

        let snapshot = self.cache.read().await;
        snapshot.find(kid).ok_or_else(|| {
            tracing::warn!("jwks.get.key_not_found_after_refresh");
            Error::UnkwnownKid
        })
    }

    #[tracing::instrument(skip_all)]
    async fn refresh(&self, force: bool) -> Result<(), Error> {
        let _guard = self.refresh_lock.lock().await;
        {
            let snapshot = self.cache.read().await;
            if !self.should_refresh(&snapshot, force) {
                return Ok(());
            }
        }

        let now = self.clock.now();
        tracing::info!("jwks.refresh.starting");

        match self.provider.get_keys().await {
            Ok(keys) => {
                let snapshot = Arc::new(Snapshot {
                    keys,
                    fetched_at: now,
                    last_error_at: None,
                });
                let mut writer = self.cache.write().await;
                *writer = snapshot;
                Ok(())
            }
            Err(err) => {
                let mut state = self.cache.write().await;
                let mut snapshot = (**state).clone();
                snapshot.last_error_at = Some(self.clock.now());
                *state = Arc::new(snapshot);

                tracing::error!(
                    error = %err,
                    backoff_secs = self.config.backoff_duration.as_secs(),
                    "jwks.refresh.failed"
                );
                Err(err)
            }
        }
    }
}

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("Unknown kid")]
    UnkwnownKid,

    #[error("Failed to fetch JWKS")]
    FetchFailed(#[source] reqwest::Error),

    #[error("HTTP error: {0}")]
    HttpStatus(reqwest::StatusCode),

    #[error("Invalid JWKS response")]
    InvalidResponse(#[source] reqwest::Error),

    #[error("Invalid URL")]
    InvalidUrl(#[source] reqwest::Error),

    #[error("HTTP client initialization failed")]
    HttpClient(#[source] reqwest::Error),

    #[error("Invalid token signature")]
    InvalidSignature(#[from] jsonwebtoken::errors::Error),
}
