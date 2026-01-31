use std::sync::Arc;

use axum::{extract::FromRequestParts, http::request::Parts};
use strawberry_foundation::{clock::SystemClock, rand::RandGenerator};
use strawberry_tracing::{RootSpan, RootSpanError};

use crate::{
    config::{self, AppConfig, Config},
    db::Db,
    nats::{self, Nats},
    s3::S3,
};

pub trait Context:
    Clone
    + Send
    + Sync
    + 'static
    + strawberry_foundation::Context
    + strawberry_auth::Context<Config: Config>
{
    fn s3(&self) -> &S3;
    fn db(&self) -> &Db;
    fn queue(&self) -> &Nats;
    fn config(&self) -> &Self::Config;
    fn clock(&self) -> Self::Clock;
    fn rand(&self) -> Self::Rand;
}

#[derive(Clone)]
pub struct AppContext {
    config: Arc<AppConfig>,
    clock: SystemClock,
    rand: RandGenerator,
    db: Arc<Db>,
    s3: Arc<S3>,
    auth: Arc<strawberry_auth::AuthProvider<Self>>,
    queue: Arc<Nats>,
}

impl strawberry_foundation::Context for AppContext {
    type Clock = SystemClock;
    type Rand = RandGenerator;
}

impl strawberry_auth::Context for AppContext {
    type Config = config::AppConfig;
    type Jwks = strawberry_auth::JwksCache<Self>;
    type Provider = strawberry_auth::HttpJwksProvider;
    type Auth = strawberry_auth::AuthProvider<Self>;

    fn auth(&self) -> &Self::Auth {
        &self.auth
    }
}

impl Context for AppContext {
    fn db(&self) -> &Db {
        &self.db
    }

    fn s3(&self) -> &S3 {
        &self.s3
    }

    fn queue(&self) -> &Nats {
        &self.queue
    }

    fn config(&self) -> &Self::Config {
        &self.config
    }

    fn clock(&self) -> Self::Clock {
        self.clock
    }

    fn rand(&self) -> Self::Rand {
        self.rand
    }
}

impl AppContext {
    pub async fn new(config: AppConfig) -> Result<Self, anyhow::Error> {
        let clock = SystemClock;
        let rand = RandGenerator;

        let db = Db::from_config(&config).await?;

        let s3 = S3::from_config(&config).await?;
        s3.init_buckets().await?;

        let nats = Nats::from_config(&config).await?;

        let auth = {
            let provider = strawberry_auth::HttpJwksProvider::new(&config)?;
            let jwks = strawberry_auth::JwksCache::new(provider, clock, &config);
            strawberry_auth::AuthProvider::new(jwks.clone(), &config)
        };

        Ok(Self {
            clock,
            rand,
            config: Arc::new(config),
            db: Arc::new(db),
            s3: Arc::new(s3),
            queue: Arc::new(nats),
            auth: Arc::new(auth),
        })
    }
}

#[derive(Clone)]
pub struct ReqContext<C> {
    pub ctx: C,
    pub span: RootSpan,
}

impl<C> std::ops::Deref for ReqContext<C> {
    type Target = C;

    fn deref(&self) -> &Self::Target {
        &self.ctx
    }
}

impl<C: Context> FromRequestParts<C> for ReqContext<C> {
    type Rejection = RootSpanError;

    async fn from_request_parts(parts: &mut Parts, state: &C) -> Result<Self, Self::Rejection> {
        let span = RootSpan::from_request_parts(parts, state).await?;

        Ok(ReqContext {
            ctx: state.clone(),
            span,
        })
    }
}
