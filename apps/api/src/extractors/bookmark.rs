use crate::{context::Context, models::bookmark::Bookmark};
use axum::{
    extract::{FromRequestParts, Path},
    http::{StatusCode, request::Parts},
};
use strawberry_auth::Authorized;
use uuid::Uuid;

pub struct BookmarkOwner(pub Bookmark);

impl<C: Context> FromRequestParts<C> for BookmarkOwner {
    type Rejection = StatusCode;

    async fn from_request_parts(parts: &mut Parts, ctx: &C) -> Result<Self, Self::Rejection> {
        let Authorized(actor) = Authorized::from_request_parts(parts, ctx)
            .await
            .map_err(|_| StatusCode::UNAUTHORIZED)?;

        let Path(bookmark_id) = Path::<Uuid>::from_request_parts(parts, ctx)
            .await
            .map_err(|_| StatusCode::BAD_REQUEST)?;

        let bookmark = ctx.db()
            .bookmarks
            .get_by_id_and_owner(bookmark_id, actor.id())
            .await
            .map_err(|e| {
                tracing::warn!(error = ?e, user_id = %actor.id(), bookmark_id = %bookmark_id, "Ownership check failed");
                StatusCode::NOT_FOUND
            })?;

        Ok(BookmarkOwner(bookmark))
    }
}
