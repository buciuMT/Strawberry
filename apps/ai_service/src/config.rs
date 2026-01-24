use crate::db;
use crate::nats;
use crate::o11y;
use crate::s3;
use std::env;
use std::time::Duration;
use strawberry_foundation::secret::Secret;

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("Invalid environment: {0}")]
    InvalidEnvironment(String),
    #[error("Invalid number for {0}: {1}")]
    InvalidNumber(&'static str, String),
    #[error("Invalid URL for {0}: {1}")]
    InvalidUrl(&'static str, String),
    #[error("Missing required environment variable: {0}")]
    Missing(&'static str),
}
fn env_var(key: &'static str) -> Result<String, Error> {
    std::env::var(key).map_err(|_| Error::Missing(key))
}
fn env_bool(key: &str) -> Option<bool> {
    std::env::var(key).ok().and_then(|s| match s.as_str() {
        "true" | "1" | "yes" => Some(true),
        "false" | "0" | "no" => Some(false),
        _ => None,
    })
}
fn env_duration(key: &str) -> Option<Duration> {
    std::env::var(key)
        .ok()
        .and_then(|s| s.parse::<u64>().ok())
        .map(Duration::from_secs)
}
fn env_u32(key: &'static str) -> Result<u32, Error> {
    std::env::var(key)
        .map_err(|_| Error::Missing(key))
        .and_then(|s| s.parse::<u32>().map_err(|_| Error::InvalidNumber(key, s)))
}

pub trait Config: HttpConfig + strawberry_auth::Config {}

pub trait HttpConfig {
    fn http_port(&self) -> u16;

    fn http_request_timeout(&self) -> Duration;
}
#[derive(Debug, Clone)]
pub struct AppConfig {
    environment: Environment,
    nats_token: String,
    nats_endpoint: String,

    clickstack_ingestion_api_key: Secret<String>,
    o11y_logs_enable: bool,
    o11y_logs_level: String,
    o11y_metrics_enable: bool,
    o11y_metrics_read_interval: Duration,
    o11y_tracing_enable: bool,

    db_connection_url: Secret<String>,
    db_max_connections: u32,

    s3_region: String,
    s3_private_bucket: String,
    s3_public_bucket: String,
    s3_access_key: String,
    s3_secret_key: String,
    s3_endpoint: String,
}

impl AppConfig {
    pub fn from_env() -> Result<Self, Error> {
        let nats_token = env_var("NATS_TOKEN")?;
        let nats_endpoint = env_var("NATS_ENDPOINT")?;

        Ok(Self {
            environment: env_var("ENVIRONMENT")?.try_into()?,
            nats_token,
            nats_endpoint,

            clickstack_ingestion_api_key: env_var("CLICKSTACK_INGESTION_API_KEY")
                .map(Secret::new)?,

            o11y_logs_enable: env_bool("O11Y_LOGS_ENABLE").unwrap_or(true),
            o11y_logs_level: env_var("O11Y_LOGS_LEVEL").unwrap_or_default(),
            o11y_metrics_enable: env_bool("O11Y_METRICS_ENABLE").unwrap_or(true),
            o11y_metrics_read_interval: env_duration("O11Y_METRICS_READ_INTERVAL")
                .unwrap_or(Duration::from_secs(60)),
            o11y_tracing_enable: env_bool("O11Y_TRACING_ENABLE").unwrap_or(true),

            db_connection_url: env_var("DB_CONNECTION_URL").map(Secret::new)?,
            db_max_connections: env_u32("DB_MAX_CONNECTIONS").unwrap_or(10),

            s3_region: env_var("S3_REGION")?,
            s3_private_bucket: env_var("S3_PRIVATE_BUCKET")?,
            s3_public_bucket: env_var("S3_PUBLIC_BUCKET")?,
            s3_access_key: env_var("S3_ACCESS_KEY")?,
            s3_secret_key: env_var("S3_SECRET_KEY")?,
            s3_endpoint: env_var("S3_ENDPOINT")?,
        })
    }
}

impl nats::Config for AppConfig {
    fn nats_token(&self) -> &str {
        &self.nats_token
    }
    fn nats_endpoint(&self) -> &str {
        &self.nats_endpoint
    }
}
impl o11y::Config for AppConfig {
    fn environment(&self) -> Environment {
        self.environment
    }

    fn clickstack_ingestion_api_key(&self) -> &Secret<String> {
        &self.clickstack_ingestion_api_key
    }

    fn o11y_logs_enable(&self) -> bool {
        self.o11y_logs_enable
    }

    fn o11y_logs_level(&self) -> &str {
        &self.o11y_logs_level
    }

    fn o11y_metrics_enable(&self) -> bool {
        self.o11y_metrics_enable
    }

    fn o11y_metrics_read_interval(&self) -> Duration {
        self.o11y_metrics_read_interval
    }

    fn o11y_tracing_enable(&self) -> bool {
        self.o11y_tracing_enable
    }
}

#[derive(Clone, Copy, Debug, serde::Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Environment {
    Development,
    Production,
}

impl TryInto<Environment> for String {
    type Error = Error;

    fn try_into(self) -> Result<Environment, Self::Error> {
        match self.as_str() {
            "development" => Ok(Environment::Development),
            "production" => Ok(Environment::Production),
            _ => Err(Error::InvalidEnvironment(self)),
        }
    }
}

impl s3::Config for AppConfig {
    fn s3_access_key(&self) -> &str {
        &self.s3_access_key
    }
    fn s3_secret_key(&self) -> &str {
        &self.s3_secret_key
    }
    fn s3_region(&self) -> &str {
        &self.s3_region
    }
    fn s3_public_bucket(&self) -> &str {
        &self.s3_public_bucket
    }
    fn s3_private_bucket(&self) -> &str {
        &self.s3_private_bucket
    }
    fn s3_endpoint(&self) -> &str {
        &self.s3_endpoint
    }
}
impl db::Config for AppConfig {
    fn db_connection_url(&self) -> &Secret<String> {
        &self.db_connection_url
    }

    fn db_max_connections(&self) -> u32 {
        self.db_max_connections
    }
}

impl Environment {
    pub const fn as_str(self) -> &'static str {
        match self {
            Environment::Development => "development",
            Environment::Production => "production",
        }
    }
}
