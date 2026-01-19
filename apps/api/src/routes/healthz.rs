use axum::{
    Router,
    http::StatusCode,
    response::{IntoResponse, Result},
    routing::get,
};

use crate::context::{Context, ReqContext};

pub fn router<C: Context>() -> Router<C> {
    Router::new().route("/healthz", get(healthz::<C>))
}

#[tracing::instrument(skip_all)]
async fn healthz<C: Context>(ctx: ReqContext<C>) -> Result<impl IntoResponse> {
    ctx.db().ping().await.map_err(|err| {
        ctx.span.set_attribute("health.db_error", err.to_string());
        tracing::error!(error = ?err, "health.db_ping_failed");
        Error::Unhealthy(err.into())
    })?;

    Ok((StatusCode::OK, "ok".to_string()))
}

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error(transparent)]
    Unhealthy(#[from] anyhow::Error),
}

impl IntoResponse for Error {
    fn into_response(self) -> axum::response::Response {
        match self {
            Error::Unhealthy(err) => {
                (StatusCode::INTERNAL_SERVER_ERROR, err.to_string()).into_response()
            }
        }
    }
}
