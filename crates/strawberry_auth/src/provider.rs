use async_trait::async_trait;
use axum::{
    Json,
    http::{HeaderMap, StatusCode},
};
use jsonwebtoken::{Validation, decode, decode_header};

use crate::{
    actor::Actor,
    context::{Config, Context},
    jwks::{self, JwksStorage},
};

#[async_trait]
pub trait Authenticator: Send + Sync + 'static {
    async fn authenticate(&self, headers: &HeaderMap) -> Result<Actor, Error>;
}

pub struct AuthProvider<C: Context> {
    jwks: C::Jwks,
    validation: Validation,
}

impl<C: Context> AuthProvider<C> {
    pub fn new(jwks: C::Jwks, config: &C::Config) -> Self {
        let validation = {
            let mut validation = Validation::new(config.jwt_algorithm());
            validation.set_audience(&[config.jwt_audience()]);
            validation.set_issuer(&[config.jwt_issuer()]);
            validation
        };

        Self { jwks, validation }
    }

    pub fn jwks(&self) -> &C::Jwks {
        &self.jwks
    }
}

#[async_trait]
impl<C: Context> Authenticator for AuthProvider<C> {
    #[tracing::instrument(skip_all)]
    async fn authenticate(&self, headers: &HeaderMap) -> Result<Actor, Error> {
        let token = extract_bearer_token(headers)?;
        // tracing::info!("{}", format!("Jwt: {}", token));
        let header = decode_header(token).map_err(|e| {
            tracing::debug!(error = %e, "auth.invalid_token_header");
            Error::InvalidToken
        })?;

        let kid = header.kid.ok_or_else(|| {
            tracing::debug!("auth.missing_kid");
            Error::MissingKid
        })?;

        let decoding_key = self.jwks.get(&kid).await.map_err(|e| {
            tracing::warn!(kid = %kid, error = %e, "auth.jwks_lookup_failed");
            match e {
                jwks::Error::UnkwnownKid => Error::UnknownKey,
                _ => Error::ServiceUnavailable,
            }
        })?;

        let data = decode::<Claims>(token, &decoding_key, &self.validation).map_err(|e| {
            tracing::debug!(error = %e, "auth.token_validation_failed");
            Error::InvalidSignature
        })?;

        Ok(data.claims.into())
    }
}

#[derive(Debug, serde::Deserialize)]
struct Claims {
    sub: String,
    #[allow(dead_code)]
    exp: usize,
    email: Option<String>,
    name: Option<String>,
}

impl From<Claims> for Actor {
    fn from(val: Claims) -> Self {
        Actor {
            id: val.sub,
            email: val.email,
            name: val.name,
        }
    }
}

fn extract_bearer_token(headers: &HeaderMap) -> Result<&str, Error> {
    let auth_header = headers
        .get(axum::http::header::AUTHORIZATION)
        .ok_or(Error::MissingHeader)?;

    let auth_str = auth_header.to_str().map_err(|_| Error::InvalidHeader)?;

    auth_str.strip_prefix("Bearer ").ok_or(Error::InvalidScheme)
}

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error("Missing Authorization header")]
    MissingHeader,

    #[error("Invalid Authorization header")]
    InvalidHeader,

    #[error("Invalid authentication scheme (expected: Bearer)")]
    InvalidScheme,

    #[error("Invalid token format")]
    InvalidToken,

    #[error("Token missing kid (key ID)")]
    MissingKid,

    #[error("Unknown signing key")]
    UnknownKey,

    #[error("Invalid token signature")]
    InvalidSignature,

    #[error("Authentication service unavailable")]
    ServiceUnavailable,
}

impl axum::response::IntoResponse for Error {
    fn into_response(self) -> axum::response::Response {
        let (status, code, message) = match &self {
            Error::MissingHeader | Error::InvalidHeader | Error::InvalidScheme => (
                StatusCode::UNAUTHORIZED,
                "invalid_request",
                self.to_string(),
            ),
            Error::InvalidToken | Error::MissingKid | Error::InvalidSignature => {
                (StatusCode::UNAUTHORIZED, "invalid_token", self.to_string())
            }
            Error::UnknownKey => (
                StatusCode::UNAUTHORIZED,
                "invalid_token",
                "Invalid signing key".to_string(),
            ),
            Error::ServiceUnavailable => (
                StatusCode::SERVICE_UNAVAILABLE,
                "temporarily_unavailable",
                "Authentication service temporarily unavailable".to_string(),
            ),
        };

        let body = Json(serde_json::json!({
            "error": code,
            "error_description": message,
        }));

        (status, body).into_response()
    }
}
