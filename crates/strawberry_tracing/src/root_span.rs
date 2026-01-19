use axum::{extract::FromRequestParts, http::StatusCode, response::IntoResponse};
use opentelemetry::{Key, Value};
use tracing_opentelemetry::OpenTelemetrySpanExt;

use crate::root_span;

#[derive(Clone, Debug)]
pub struct RootSpan(tracing::Span);

impl RootSpan {
    pub(crate) fn new(span: tracing::Span) -> Self {
        Self(span)
    }

    pub fn set_attribute(&self, key: impl Into<Key>, value: impl Into<Value>) {
        self.0.set_attribute(key, value);
    }
}

impl std::ops::Deref for RootSpan {
    type Target = tracing::Span;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}

impl From<RootSpan> for tracing::Span {
    fn from(value: RootSpan) -> Self {
        value.0
    }
}

impl<S: Send + Sync> FromRequestParts<S> for RootSpan {
    type Rejection = RootSpanError;

    async fn from_request_parts(
        parts: &mut axum::http::request::Parts,
        _: &S,
    ) -> Result<Self, Self::Rejection> {
        parts
            .extensions
            .get::<RootSpan>()
            .cloned()
            .ok_or(RootSpanError)
    }
}

#[derive(Debug)]
pub struct RootSpanError;

impl IntoResponse for RootSpanError {
    fn into_response(self) -> axum::response::Response {
        (
            StatusCode::INTERNAL_SERVER_ERROR,
            "Failed to retrieve the root span from request-local storage.",
        )
            .into_response()
    }
}

impl std::fmt::Display for RootSpanError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        write!(
            f,
            "Failed to retrieve the root span from request-local storage."
        )
    }
}

impl std::error::Error for RootSpanError {}

pub trait RootSpanBuilder {
    fn on_request<B>(req: &axum::http::Request<B>) -> tracing::Span;
    fn on_response<B, E: std::fmt::Display>(
        span: tracing::Span,
        outcome: &Result<axum::response::Response<B>, E>,
    );
}

pub struct DefaultRootSpanBuilder;

impl RootSpanBuilder for DefaultRootSpanBuilder {
    fn on_request<B>(req: &axum::http::Request<B>) -> tracing::Span {
        root_span!(level = crate::Level::INFO, req)
    }

    fn on_response<B, E: std::fmt::Display>(
        span: tracing::Span,
        outcome: &Result<axum::response::Response<B>, E>,
    ) {
        match &outcome {
            Ok(res) => {
                let code = res.status().as_u16();
                span.record("http.status_code", code as i32);

                span.record(
                    "otel.status_code",
                    if res.status().is_server_error() {
                        "ERROR"
                    } else {
                        "OK"
                    },
                );
            }
            Err(err) => {
                let display = format!("{err}");
                let debug = format!("{err}");

                span.record("exception.message", tracing::field::display(display));
                span.record("exception.details", tracing::field::display(debug));

                span.record(
                    "http.status_code",
                    StatusCode::INTERNAL_SERVER_ERROR.as_u16() as i32,
                );
                span.record("otel.status_code", "ERROR");
            }
        }
    }
}
