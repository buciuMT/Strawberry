use axum::extract::FromRequestParts;
use strawberry_tracing::RootSpan;

use crate::{actor::Actor, context::Context, provider::Authenticator};

pub struct Authorized(pub Actor);

impl<C: Context> FromRequestParts<C> for Authorized {
    type Rejection = crate::provider::Error;

    async fn from_request_parts(
        parts: &mut axum::http::request::Parts,
        ctx: &C,
    ) -> Result<Self, Self::Rejection> {
        match ctx.auth().authenticate(&parts.headers).await {
            Ok(actor) => {
                if let Some(root_span) = parts.extensions.get::<RootSpan>() {
                    root_span.set_attribute("user.id", actor.id.clone());
                }
                Ok(Authorized(actor))
            }
            Err(err) => {
                if let Some(root_span) = parts.extensions.get::<RootSpan>() {
                    root_span.set_attribute("auth.error", err.to_string());
                    root_span.set_attribute("auth.success", false);
                }

                tracing::warn!(error = %err, "auth.request_rejected");
                Err(err)
            }
        }
    }
}

pub struct MaybeAuthorized(pub Option<Actor>);

impl<C: Context> FromRequestParts<C> for MaybeAuthorized {
    type Rejection = crate::provider::Error;

    async fn from_request_parts(
        parts: &mut axum::http::request::Parts,
        ctx: &C,
    ) -> Result<Self, Self::Rejection> {
        match ctx.auth().authenticate(&parts.headers).await {
            Ok(actor) => {
                if let Some(root_span) = parts.extensions.get::<RootSpan>() {
                    root_span.set_attribute("user.id", actor.id.clone());
                }
                tracing::debug!(user_id = %actor.id, "auth.optional_success");
                Ok(MaybeAuthorized(Some(actor)))
            }
            Err(err) => {
                if let Some(root_span) = parts.extensions.get::<RootSpan>() {
                    root_span.set_attribute("auth.error", err.to_string());
                    root_span.set_attribute("auth.success", false);
                }

                tracing::debug!(error = %err, "auth.optional_failed");
                Ok(MaybeAuthorized(None))
            }
        }
    }
}
