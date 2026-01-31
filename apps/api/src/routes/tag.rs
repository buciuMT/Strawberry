//! # Tag API Routes
//!
//! This module defines the HTTP endpoints for managing tags associated with bookmarks.
//! It allows users to organize their bookmarks by adding or removing descriptive tags.
//!
//! **Endpoints:**
//! - `POST /v1/bookmark/{id}/tags`: Attach a new tag.
//! - `DELETE /v1/bookmark/{id}/tags/{name}`: Detach a tag.

use axum::{
    Json,
    extract::Path,
    http::StatusCode,
    response::{IntoResponse, Result},
};
use strawberry_auth::Authorized;
use strawberry_routes_macro::routes;
use utoipa_axum::router::OpenApiRouter;
use uuid::Uuid;

use crate::{
    context::{Context, ReqContext},
    extractors::BookmarkOwner,
    models::tag::AddTagRequest,
};

/// The OpenAPI Tag for grouping these endpoints.
pub const TAG: &str = "Tag";

/// Configures the OpenApi router for tag-related endpoints.
pub fn router<C: Context>() -> OpenApiRouter<C> {
    OpenApiRouter::new()
        .routes(routes!(add_tag::<C>))
        .routes(routes!(remove_tag::<C>))
}

/// Adds a tag to a specific bookmark.
///
/// If the tag does not exist in the system, it will be created automatically.
/// If the bookmark already has this tag, the operation is idempotent (does nothing).
///
/// **Validation:**
/// - Tag names are trimmed of leading/trailing whitespace.
/// - Empty tags are rejected with `400 Bad Request`.
#[utoipa::path(
    post,
    path = "/v1/bookmark/{id}/tags",
    operation_id = "v1.tag.add",
    tag = TAG,
    security(("api_jwt_token" = [])),
    params(
        ("id" = String, Path, description = "The UUID of the bookmark", format = "uuid") 
    ),
    request_body = AddTagRequest,
    responses(
        (status = 200, description = "Tag added to bookmark"),
        (status = 400, description = "Invalid tag name (empty)"),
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
    let tag_name = validate_and_normalize_tag(&payload.name).map_err(|_| {
        tracing::warn!("Attempted to add invalid tag");
        StatusCode::BAD_REQUEST
    })?;

    ctx.db()
        .bookmarks
        .add_tag(bookmark.id, actor.id(), &tag_name)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to add tag");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(StatusCode::OK)
}

/// Removes a specific tag from a bookmark.
///
/// This dissociates the tag from the bookmark. It checks if the tag becomes an "orphan"
/// (unused by any bookmark) and cleans it up if necessary.
#[utoipa::path(
    delete,
    path = "/v1/bookmark/{id}/tags/{name}",
    operation_id = "v1.tag.remove",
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
    let (_, raw_name) = path;

    let tag_name = validate_and_normalize_tag(&raw_name).map_err(|_| StatusCode::BAD_REQUEST)?;

    ctx.db()
        .bookmarks
        .remove_tag(bookmark.id, actor.id(), &tag_name)
        .await
        .map_err(|e| {
            tracing::error!(error = ?e, bookmark_id = %bookmark.id, "Failed to remove tag");
            StatusCode::INTERNAL_SERVER_ERROR
        })?;

    Ok(StatusCode::OK)
}

/// Trims whitespace and ensures the tag is not empty.
fn validate_and_normalize_tag(input: &str) -> std::result::Result<String, ()> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Err(());
    }
    // Optional: You could enforce lowercase here if you wanted consistent casing
    // Ok(trimmed.to_lowercase())
    Ok(trimmed.to_string())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_normalize_valid_tag() {
        let input = "rust";
        let result = validate_and_normalize_tag(input);
        assert_eq!(result.unwrap(), "rust");
    }

    #[test]
    fn test_normalize_trims_spaces() {
        let input = "  python  ";
        let result = validate_and_normalize_tag(input);
        assert_eq!(result.unwrap(), "python");
    }

    #[test]
    fn test_normalize_rejects_empty() {
        let input = "";
        let result = validate_and_normalize_tag(input);
        assert!(result.is_err());
    }

    #[test]
    fn test_normalize_rejects_whitespace_only() {
        let input = "   ";
        let result = validate_and_normalize_tag(input);
        assert!(result.is_err());
    }

    #[test]
    fn test_dto_instantiation() {
        // Basic sanity check that our DTO works as expected
        let req = AddTagRequest {
            name: "testing".to_string(),
        };
        assert_eq!(req.name, "testing");
    }
}
