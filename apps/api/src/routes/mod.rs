use axum::{Router, http::StatusCode};
use tower_http::timeout::TimeoutLayer;
use utoipa::{
    Modify, OpenApi,
    openapi::security::{HttpAuthScheme, HttpBuilder, SecurityScheme},
};
use utoipa_axum::router::OpenApiRouter;

use crate::{config::HttpConfig, context::Context};

mod bookmark;
mod foo;
mod healthz;
mod tag;

#[derive(OpenApi)]
#[openapi(
  modifiers(&SecurityAddon),
  tags(
    (name = foo::TAG, description = foo::TAG_DESCRIPTION)
  )
)]
pub struct ApiDoc;

struct SecurityAddon;
impl Modify for SecurityAddon {
    fn modify(&self, openapi: &mut utoipa::openapi::OpenApi) {
        openapi.components = Some(
            utoipa::openapi::ComponentsBuilder::new()
                .security_scheme(
                    "api_jwt_token",
                    SecurityScheme::Http(
                        HttpBuilder::new()
                            .scheme(HttpAuthScheme::Bearer)
                            .bearer_format("JWT")
                            .build(),
                    ),
                )
                .build(),
        )
    }
}

pub fn new<C: Context>(ctx: C) -> Router {
    let (router, api) = OpenApiRouter::with_openapi(ApiDoc::openapi())
        .merge(foo::router())
        .merge(bookmark::router())
        .merge(tag::router())
        .split_for_parts();

    let req_timeout = ctx.config().http_request_timeout();
    router
        .merge(healthz::router())
        .with_state(ctx)
        .merge(openapi::router(api))
        .layer(strawberry_tracing::TracingLayer::default())
        .layer(TimeoutLayer::with_status_code(
            StatusCode::GATEWAY_TIMEOUT,
            req_timeout,
        ))
}

mod openapi {
    use axum::{Json, Router, routing::get};
    use utoipa::openapi::OpenApi;
    use utoipa_scalar::{Scalar, Servable};

    pub fn router(api: OpenApi) -> Router {
        let doc = api.clone();

        Router::new()
            .route("/openapi.json", get(async || Json(doc)))
            .merge(Scalar::with_url("/scalar", api))
    }
}
