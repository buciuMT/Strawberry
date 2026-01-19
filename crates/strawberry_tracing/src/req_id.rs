use axum::{extract::FromRequestParts, http::StatusCode, response::IntoResponse};

#[derive(Clone, Copy, Debug)]
pub struct ReqId(uuid::Uuid);

impl ReqId {
    pub(crate) fn generate() -> Self {
        Self(uuid::Uuid::now_v7())
    }
}

impl std::ops::Deref for ReqId {
    type Target = uuid::Uuid;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}

impl From<ReqId> for uuid::Uuid {
    fn from(value: ReqId) -> Self {
        value.0
    }
}

impl std::fmt::Display for ReqId {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(f, "{}", self.0)
    }
}

impl<S: Send + Sync> FromRequestParts<S> for ReqId {
    type Rejection = ReqIdError;

    async fn from_request_parts(
        parts: &mut axum::http::request::Parts,
        _: &S,
    ) -> Result<Self, Self::Rejection> {
        parts.extensions.get::<ReqId>().copied().ok_or(ReqIdError)
    }
}

#[derive(Debug)]
pub struct ReqIdError;

impl IntoResponse for ReqIdError {
    fn into_response(self) -> axum::response::Response {
        (
            StatusCode::INTERNAL_SERVER_ERROR,
            "Failed to retrieve request id from request-local storage.",
        )
            .into_response()
    }
}

impl std::fmt::Display for ReqIdError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(
            f,
            "Failed to retrieve request id from request-local storage.",
        )
    }
}

impl std::error::Error for ReqIdError {}
