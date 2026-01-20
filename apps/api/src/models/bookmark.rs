use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

use utoipa::ToSchema;

use super::Tag;

#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema)]
pub struct Bookmark {
    pub id: Uuid,
    pub user_id: String,
    pub original_url: String,
    pub s3_key: String,
    pub extension: String,
    pub status: String,
    pub content_extracted: Option<String>,
    pub summary: Option<String>,
    pub ai_error: Option<String>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema)]
pub struct BookmarkView {
    pub bookmark_content: String,
    pub bookmark_tags: Vec<Tag>,
    pub summary: Option<String>,
    pub status: String,
}
