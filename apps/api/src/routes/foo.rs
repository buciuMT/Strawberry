use axum::{
    Json,
    http::StatusCode,
    response::{IntoResponse, Result},
};
use strawberry_auth::Authorized;
use strawberry_routes_macro::routes;
use utoipa_axum::router::OpenApiRouter;

use crate::context::{Context, ReqContext};
use crate::s3::BucketType as MyBucketType;
use aws_sdk_s3::types::BucketType;

pub const TAG: &str = "Foo";
pub const TAG_DESCRIPTION: &str = "Foo-related endpoints";

pub fn router<C: Context>() -> OpenApiRouter<C> {
    OpenApiRouter::new()
        .routes(routes!(bar::<C>))
        .routes(routes!(authn_bar::<C>))
        .routes(routes!(test_upload::<C>))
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



#[derive(serde::Deserialize, utoipa::ToSchema)]
struct UploadRequest {
    filename: String,
    content: String,
}

#[derive(serde::Serialize, utoipa::ToSchema)]
struct UploadResponse {
    message: String,
    bucket: String,
    key: String,
}

#[utoipa::path(
  post, path = "/v1/foo/test_upload",
  operation_id = "v1.foo.test_upload",
  tag = TAG,
  request_body = UploadRequest,
  responses((status = OK, body = UploadResponse))
)]
#[tracing::instrument(skip_all)]
async fn test_upload<C: Context>(
    ctx: ReqContext<C>, 
    Json(payload): Json<UploadRequest>
) -> Result<impl IntoResponse> {
    let filename = if payload.filename.ends_with(".txt") {
        payload.filename
    } else {
        format!("{}.txt", payload.filename)
    };
    
    let body_bytes = payload.content.into_bytes();

    ctx.s3()
        .upload_file(MyBucketType::Private, &filename, body_bytes)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, "failed to upload to s3");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok((
        StatusCode::OK, 
        Json(UploadResponse { 
            message: "File uploaded successfully".into(),
            bucket: "private".into(),
            key: filename,
        })
    ))
}