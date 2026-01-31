use axum::{
    Json,
    extract::{Path, Query},
    http::StatusCode,
    response::{IntoResponse, Result},
};
use std::{fmt, time::Duration};
use strawberry_auth::Authorized;
use strawberry_routes_macro::routes;
use utoipa_axum::router::OpenApiRouter;
use uuid::Uuid;

use crate::models::{Bookmark, ListBookmarksQuery, Tag, bookmark::PreviewBookmark};
use crate::s3::BucketType;
use crate::{
    context::{Context, ReqContext},
    extractors::BookmarkOwner,
    models::bookmark::BookmarkView,
};
use chrono::{DateTime, Utc};

pub const TAG: &str = "Bookmark";

pub fn router<C: Context>() -> OpenApiRouter<C> {
    OpenApiRouter::new()
        .routes(routes!(create_presigned_url::<C>))
        .routes(routes!(notify_upload::<C>))
        .routes(routes!(get_bookmark_view::<C>))
        .routes(routes!(list_bookmark_view::<C>))
        .routes(routes!(check_if_website_is_bookmarked::<C>))
        .routes(routes!(delete_bookmark::<C>))
        .routes(routes!(add_tag::<C>))
        .routes(routes!(remove_tag::<C>))
}

#[derive(serde::Deserialize, utoipa::ToSchema, Debug)]
#[serde(rename_all = "lowercase")]
pub enum Extension {
    Html,
    Txt,
    Pdf,
    Webp,
}

impl fmt::Display for Extension {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        let s = match self {
            Extension::Html => "html",
            Extension::Txt => "txt",
            Extension::Pdf => "pdf",
            Extension::Webp => "webp",
        };
        write!(f, "{}", s)
    }
}

#[derive(serde::Deserialize, utoipa::ToSchema)]
pub struct CreateBookmarkRequest {
    pub bookmark_url: String,
    pub extension: Extension,
}

#[derive(serde::Serialize, utoipa::ToSchema)]
pub struct PresignedUrlResponse {
    pub upload_url: String,
    pub key: String,
}

#[utoipa::path(
  post, path = "/v1/bookmark/presigned",
  operation_id = "v1.bookmark.create_presigned",
  tag = TAG,
  security(("api_jwt_token" = [])),
  request_body = CreateBookmarkRequest,
  responses(
    (status = 200, body = PresignedUrlResponse),
    (status = 401, description = "Unauthorized")
  )
)]
#[tracing::instrument(skip_all)]
async fn create_presigned_url<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    Json(payload): Json<CreateBookmarkRequest>,
) -> Result<impl IntoResponse> {
    let ext_str = payload.extension.to_string();

    let upload_info = ctx
        .s3()
        .get_upload_params(BucketType::Private, &ext_str, Duration::from_secs(600))
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, "failed to generate presigned url");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    ctx.db()
        .bookmarks
        .create_pending_bookmark(
            actor.id(),
            &payload.bookmark_url,
            &upload_info.key,
            &ext_str,
        )
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, "failed to save bookmark");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(Json(PresignedUrlResponse {
        upload_url: upload_info.url,
        key: upload_info.key,
    }))
}

#[derive(serde::Serialize)]
struct AnalysisTask {
    bookmark_id: uuid::Uuid,
    user_id: String,
    s3_key: String,
}

#[derive(serde::Deserialize, utoipa::ToSchema)]
pub struct NotifyUploadRequest {
    pub s3_key: String,
}

#[utoipa::path(
  post, path = "/v1/bookmark/notify",
  operation_id = "v1.bookmark.notify",
  tag = TAG,
  security(("api_jwt_token" = [])),
  request_body = NotifyUploadRequest,
  responses(
    (status = 200, description = "Bookmark marked as completed"),
    (status = 404, description = "Bookmark not found or not in pending state")
  )
)]
async fn notify_upload<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    Json(payload): Json<NotifyUploadRequest>,
) -> Result<impl IntoResponse> {
    let bookmark = ctx
        .db()
        .bookmarks
        .transition_to_analysis(&payload.s3_key)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, key = %payload.s3_key, "Failed to notify upload");
            StatusCode::NOT_FOUND
        })?;

    #[allow(unused)]
    let task = AnalysisTask {
        bookmark_id: bookmark.id,
        user_id: actor.id().into(),
        s3_key: payload.s3_key.clone(),
    };

    // ctx.mq()
    //     .publish("extraction_exchange", "bookmark.uploaded", &task)
    //     .await
    //     .map_err(|e| {
    //         tracing::error!(error = ?e, "Failed to queue bookmark for analysis");
    //         StatusCode::INTERNAL_SERVER_ERROR
    //     })?;

    tracing::info!(key = %payload.s3_key, "Bookmark queued for AI analysis.");

    Ok(StatusCode::OK)
}

#[utoipa::path(
    get,
    path = "/v1/bookmark/{id}",
    params(
        ("id" = String, Path, description = "The UUID of the bookmark", format = "uuid") 
    ),
    responses(
        (status = 200, body = Bookmark),
        (status = 404, description = "Bookmark not found")
    )
)]
async fn get_bookmark_view<C: Context>(
    ctx: ReqContext<C>,
    BookmarkOwner(bookmark): BookmarkOwner,
) -> Result<impl IntoResponse> {
    let tags = ctx
        .db()
        .bookmarks
        .get_tags_for_bookmark(bookmark.id)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, "Failed to fetch tags");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(Json(BookmarkView {
        bookmark_content: bookmark.s3_key,
        bookmark_tags: tags,
        summary: bookmark.summary,
        status: bookmark.status,
    }))
}

#[utoipa::path(
    get,
    path = "/v1/bookmarks",
    operation_id = "v1.bookmark.list",
    tag = TAG,
    security(("api_jwt_token" = [])),
    params(
        ListBookmarksQuery
    ),
    responses(
        (status = 200, description = "List of bookmarks for the current user", body = [PreviewBookmark]),
        (status = 401, description = "Unauthorized")
    )
)]
async fn list_bookmark_view<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    Query(params): Query<ListBookmarksQuery>,
) -> Result<impl IntoResponse> {
    let page_size = params.page_size.unwrap_or(10);
    let page = params.page.unwrap_or(1);
    let offset = (page - 1) * page_size;

    let tags_vec: Option<Vec<String>> = params
        .tags
        .map(|s| s.split(',').map(|t| t.trim().to_string()).collect());

    let bookmarks: Vec<Bookmark> = ctx
        .db()
        .bookmarks
        .list_bookmarks(actor.id(), page_size, offset, tags_vec)
        .await?;

    let bookmark_ids: Vec<Uuid> = bookmarks.iter().map(|b| b.id).collect();
    let all_tags = ctx.db().bookmarks.get_tags_for_list(&bookmark_ids).await?;

    let mut response = Vec::new();
    for b in bookmarks {
        let b_tags: Vec<Tag> = all_tags
            .iter()
            .filter(|(id, _)| *id == b.id)
            .map(|(_, tag)| tag.clone())
            .collect();

        response.push(PreviewBookmark {
            id: b.id,
            url: b.original_url,
            tags: b_tags,
            summary: b.summary,
            status: b.status,
            created_at: b.created_at,
        });
    }

    Ok(Json(response))
}

#[derive(serde::Deserialize, utoipa::ToSchema)]
pub struct CheckBookmarkRequest {
    bookmark_url: String,
}

#[derive(serde::Serialize, utoipa::ToSchema)]
pub struct CheckBookmarkResponse {
    id: Uuid,
    bookmark_url: String,
    status: String,
    created_at: DateTime<Utc>,
    updated_at: DateTime<Utc>,
    tags: Vec<Tag>,
}

#[utoipa::path(
    post,
    path = "/v1/bookmark/check",
    operation_id = "v1.bookmark.check",
    tag = TAG,
    security(("api_jwt_token" = [])),
    request_body = CheckBookmarkRequest,
    responses(
        (status = 200, description = "Bookmark found", body = CheckBookmarkResponse),
        (status = 404, description = "Website is not bookmarked by this user"),
        (status = 401, description = "Unauthorized")
    )
)]
async fn check_if_website_is_bookmarked<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    Json(payload): Json<CheckBookmarkRequest>,
) -> Result<impl IntoResponse> {
    let bookmark: Bookmark = ctx
        .db()
        .bookmarks
        .get_by_url_and_owner(&payload.bookmark_url, actor.id())
        .await?;

    let tags = ctx
        .db()
        .bookmarks
        .get_tags_for_bookmark(bookmark.id)
        .await
        .unwrap_or_default();

    Ok(Json(CheckBookmarkResponse {
        id: bookmark.id,
        bookmark_url: bookmark.original_url,
        status: bookmark.status,
        created_at: bookmark.created_at,
        updated_at: bookmark.updated_at,
        tags,
    }))
}

#[utoipa::path(
    delete,
    path = "/v1/bookmark/{id}",
    operation_id = "v1.bookmark.delete",
    tag = TAG,
    security(("api_jwt_token" = [])),
    params(
        ("id" = String, Path, description = "The UUID of the bookmark", format = "uuid") 
    ),
    responses(
        (status = 200, description = "Bookmark deleted"),
        (status = 404, description = "Bookmark not found"),
        (status = 401, description = "Unauthorized")
    )
)]
async fn delete_bookmark<C: Context>(
    ctx: ReqContext<C>,
    BookmarkOwner(bookmark): BookmarkOwner,
) -> Result<impl IntoResponse> {
    ctx.s3()
        .delete_file(BucketType::Private, &bookmark.s3_key)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, key = %bookmark.s3_key, "Failed to delete file from S3");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    ctx.db()
        .bookmarks
        .delete(bookmark.id)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to delete bookmark");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(StatusCode::OK)
}

#[derive(serde::Deserialize, utoipa::ToSchema)]
pub struct AddTagRequest {
    pub name: String,
}

#[utoipa::path(
    post,
    path = "/v1/bookmark/{id}/tags",
    operation_id = "v1.bookmark.add_tag",
    tag = TAG,
    security(("api_jwt_token" = [])),
    params(
        ("id" = String, Path, description = "The UUID of the bookmark", format = "uuid") 
    ),
    request_body = AddTagRequest,
    responses(
        (status = 200, description = "Tag added to bookmark"),
        (status = 404, description = "Bookmark not found"),
        (status = 401, description = "Unauthorized")
    )
)]
async fn add_tag<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    BookmarkOwner(bookmark): BookmarkOwner,
    Json(payload): Json<AddTagRequest>,
) -> Result<impl IntoResponse> {
    ctx.db()
        .bookmarks
        .add_tag(bookmark.id, actor.id(), &payload.name)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to add tag");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(StatusCode::OK)
}

#[utoipa::path(
    delete,
    path = "/v1/bookmark/{id}/tags/{name}",
    operation_id = "v1.bookmark.remove_tag",
    tag = TAG,
    security(("api_jwt_token" = [])),
    params(
        ("id" = String, Path, description = "The UUID of the bookmark", format = "uuid"),
        ("name" = String, Path, description = "The name of the tag")
    ),
    responses(
        (status = 200, description = "Tag removed from bookmark"),
        (status = 404, description = "Bookmark not found"),
        (status = 401, description = "Unauthorized")
    )
)]
async fn remove_tag<C: Context>(
    ctx: ReqContext<C>,
    Authorized(actor): Authorized,
    BookmarkOwner(bookmark): BookmarkOwner,
    Path(path): Path<(Uuid, String)>,
) -> Result<impl IntoResponse> {
    let (_, name) = path;
    ctx.db()
        .bookmarks
        .remove_tag(bookmark.id, actor.id(), &name)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to remove tag");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(StatusCode::OK)
}
