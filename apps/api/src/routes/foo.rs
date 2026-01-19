use axum::{
    Json,
    http::StatusCode,
    response::{IntoResponse, Result},
};
use strawberry_auth::Authorized;
use strawberry_routes_macro::routes;
use utoipa_axum::router::OpenApiRouter;

use crate::context::{Context, ReqContext};

pub const TAG: &str = "Foo";
pub const TAG_DESCRIPTION: &str = "Foo-related endpoints";

pub fn router<C: Context>() -> OpenApiRouter<C> {
    OpenApiRouter::new()
        .routes(routes!(bar::<C>))
        .routes(routes!(authn_bar::<C>))
}

#[derive(serde::Serialize, utoipa::ToSchema)]
struct BarResponse {
    foo: String,
}

#[utoipa::path(
  get, path = "/v1/foo/bar",
  operation_id = "v1.foo.bar",
  tag = TAG,
  responses((status = OK, body = BarResponse))
)]
#[tracing::instrument(skip_all)]
async fn bar<C: Context>(ctx: ReqContext<C>) -> Result<impl IntoResponse> {
    Ok((StatusCode::OK, Json(BarResponse { foo: "bar".into() })))
}

#[derive(serde::Serialize, utoipa::ToSchema)]
struct AuthnBarResponse {
    user_id: String,
}

#[utoipa::path(
  get, path = "/v1/foo/authn_bar",
  operation_id = "v1.foo.authn_bar",
  tag = TAG,
  security(("api_jwt_token" = [])),
  responses(
    (status = 200, description = "Authorized actor", body = AuthnBarResponse),
    (status = 401, description = "Unauthorized"),
  )
)]
#[tracing::instrument(skip_all)]
async fn authn_bar<C: Context>(Authorized(actor): Authorized) -> Result<impl IntoResponse> {
    Ok(Json(AuthnBarResponse {
        user_id: actor.id().into(),
    }))
}
