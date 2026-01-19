use std::time::Duration;

use jsonwebtoken::Algorithm;

use crate::{
    jwks::{JwksProvider, JwksStorage},
    provider::Authenticator,
};

pub trait Context: strawberry_foundation::Context + Send + Sync + 'static {
    type Jwks: JwksStorage;
    type Config: Config;
    type Provider: JwksProvider;
    type Auth: Authenticator;

    fn auth(&self) -> &Self::Auth;
}

pub trait Config {
    fn jwks_url(&self) -> &reqwest::Url;
    fn jwks_http_timeout(&self) -> Duration;
    fn jwks_min_refresh_interval(&self) -> Duration;
    fn jwks_backoff_duration(&self) -> Duration;
    fn jwks_disable_refresher(&self) -> bool;
    fn jwks_refresh_jitter(&self) -> Duration;
    fn jwks_refresh_interval(&self) -> Duration;
    fn jwt_algorithm(&self) -> Algorithm {
        Algorithm::EdDSA
    }
    fn jwt_audience(&self) -> &str;
    fn jwt_issuer(&self) -> &str;
}
