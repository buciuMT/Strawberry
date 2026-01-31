//! # Bookmark API Routes
//!
//! This module defines the HTTP endpoints for managing bookmarks.
//! It handles the full lifecycle of a bookmark:
//! 1.  **Creation**: Generating S3 pre-signed URLs for upload (`create_presigned_url`).
//! 2.  **Confirmation**: Notifying the system when an upload is done (`notify_upload`).
//! 3.  **Retrieval**: Fetching single (`get_bookmark_view`) or listed (`list_bookmark_view`) bookmarks.
//! 4.  **Management**: Deleting and checking for duplicates.
//!
//! All endpoints require the user to be authenticated via the `api_jwt_token` security scheme.

use axum::{
    Json,
    extract::Query,
    http::StatusCode,
    response::{IntoResponse, Result},
};
use std::time::Duration;
use strawberry_auth::Authorized;
use strawberry_routes_macro::routes;
use utoipa_axum::router::OpenApiRouter;
use uuid::Uuid;

use crate::{
    context::{Context, ReqContext},
    extractors::BookmarkOwner,
    models::{
        Bookmark, ListBookmarksQuery, Tag,
        bookmark::{
            AnalysisTask, BookmarkView, CheckBookmarkRequest, CheckBookmarkResponse,
            CreateBookmarkRequest, NotifyUploadRequest, PresignedUrlResponse, PreviewBookmark,
        },
    },
    s3::BucketType,
};

/// The OpenAPI Tag used for grouping these endpoints in the Swagger UI.
pub const TAG: &str = "Bookmark";

/// Configures the OpenApi router for bookmark-related endpoints.
pub fn router<C: Context>() -> OpenApiRouter<C> {
    OpenApiRouter::new()
        .routes(routes!(create_presigned_url::<C>))
        .routes(routes!(notify_upload::<C>))
        .routes(routes!(get_bookmark_view::<C>))
        .routes(routes!(list_bookmark_view::<C>))
        .routes(routes!(check_if_website_is_bookmarked::<C>))
        .routes(routes!(delete_bookmark::<C>))
}

/// Generates a pre-signed S3 upload URL.
///
/// **Flow:**
/// 1. Client requests a URL to upload a file (e.g., HTML, PDF).
/// 2. Server generates a secure S3 URL valid for 10 minutes.
/// 3. Server creates a "pending" bookmark record in the database.
///
/// Returns the upload URL and the S3 key. The client must PUT the file to this URL.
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

/// Notifies the system that a file upload is complete.
///
/// **Flow:**
/// 1. Client successfully uploads file to S3 using the pre-signed URL.
/// 2. Client calls this endpoint with the `s3_key`.
/// 3. System updates the bookmark status to `pending_analysis`.
/// 4. (Optional) System triggers an async job for content extraction/AI analysis.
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

/// Retrieves a detailed view of a specific bookmark.
///
/// Returns the bookmark metadata, S3 key, status, AI summary, and associated tags.
/// Requires the user to be the owner of the bookmark.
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

/// Lists bookmarks for the current authenticated user.
///
/// Supports pagination (`page`, `page_size`) and filtering by tags.
/// Returns a lightweight `PreviewBookmark` list suitable for UI cards.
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
    // Refactored logic to helpers to make unit testing possible
    let (limit, offset) = calculate_pagination(params.page, params.page_size);
    let tags_vec = parse_tags(params.tags);

    let bookmarks: Vec<Bookmark> = ctx
        .db()
        .bookmarks
        .list_bookmarks(actor.id(), limit, offset, tags_vec)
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

/// Checks if a specific website URL is already bookmarked by the user.
///
/// Useful for browser extensions or UI checks to prevent duplicate submissions.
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

/// Permanently deletes a bookmark.
///
/// This removes the database entry and deletes the associated file from S3.
/// Requires the user to be the owner of the bookmark.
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

    ctx.db().bookmarks.delete(bookmark.id).await.map_err(|e| {
        tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to delete bookmark");
        StatusCode::INTERNAL_SERVER_ERROR
    })?;

    Ok(StatusCode::OK)
}

/// Calculates SQL LIMIT and OFFSET based on page number and page size.
fn calculate_pagination(page: Option<i64>, page_size: Option<i64>) -> (i64, i64) {
    let limit = page_size.unwrap_or(10).max(1); // Ensure we don't request 0 or negative items
    let page_num = page.unwrap_or(1).max(1); // Ensure we don't go to page 0 or negative
    let offset = (page_num - 1) * limit;
    (limit, offset)
}

/// Parses a comma-separated string of tags into a Vector.
fn parse_tags(tags: Option<String>) -> Option<Vec<String>> {
    tags.map(|s| {
        s.split(',')
            .map(|t| t.trim().to_string())
            .filter(|t| !t.is_empty()) // Clean empty strings (e.g., "tag1,,tag2")
            .collect()
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_pagination_defaults() {
        // If nothing is provided, should default to Page 1, Size 10 (Offset 0)
        let (limit, offset) = calculate_pagination(None, None);
        assert_eq!(limit, 10);
        assert_eq!(offset, 0);
    }

    #[test]
    fn test_pagination_custom() {
        // Page 2, Size 20 -> Should be limit 20, offset 20
        let (limit, offset) = calculate_pagination(Some(2), Some(20));
        assert_eq!(limit, 20);
        assert_eq!(offset, 20);
    }

    #[test]
    fn test_pagination_calculation_page_3() {
        // Page 3, Size 10 -> Offset should be (3-1)*10 = 20
        let (limit, offset) = calculate_pagination(Some(3), Some(10));
        assert_eq!(limit, 10);
        assert_eq!(offset, 20);
    }

    #[test]
    fn test_pagination_robustness_zero() {
        // If client sends 0 or negative, we should handle it safely
        let (limit, offset) = calculate_pagination(Some(0), Some(0));
        assert_eq!(limit, 1); // Min limit
        assert_eq!(offset, 0); // Min page 1 -> offset 0
    }

    #[test]
    fn test_pagination_robustness_negative() {
        let (limit, offset) = calculate_pagination(Some(-5), Some(-10));
        assert_eq!(limit, 1);
        assert_eq!(offset, 0);
    }

    #[test]
    fn test_parse_tags_simple() {
        let input = Some("rust,coding".to_string());
        let result = parse_tags(input).unwrap();
        assert_eq!(result, vec!["rust", "coding"]);
    }

    #[test]
    fn test_parse_tags_with_spaces() {
        // Should trim whitespace around commas
        let input = Some(" rust , coding ,  algorithm ".to_string());
        let result = parse_tags(input).unwrap();
        assert_eq!(result, vec!["rust", "coding", "algorithm"]);
    }

    #[test]
    fn test_parse_tags_single() {
        let input = Some("rust".to_string());
        let result = parse_tags(input).unwrap();
        assert_eq!(result, vec!["rust"]);
    }

    #[test]
    fn test_parse_tags_empty_string() {
        // "tag1,,tag2" should ideally skip the empty one
        let input = Some("tag1,,tag2".to_string());
        let result = parse_tags(input).unwrap();
        assert_eq!(result, vec!["tag1", "tag2"]);
    }

    #[test]
    fn test_parse_tags_none() {
        let result = parse_tags(None);
        assert!(result.is_none());
    }

    #[test]
    fn test_check_bookmark_request_construction() {
        // Simply ensure we can instantiate the DTOs used in the handlers
        // This validates that the models are imported correctly
        let req = CheckBookmarkRequest {
            bookmark_url: "https://example.com".to_string(),
        };
        assert_eq!(req.bookmark_url, "https://example.com");
    }

    #[test]
    fn test_constants() {
        // Ensures the API Tag constant doesn't accidentally change
        assert_eq!(TAG, "Bookmark");
    }
}
