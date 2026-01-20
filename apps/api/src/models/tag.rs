use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use utoipa::ToSchema;
use uuid::Uuid;

#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema, Clone)]
pub struct Tag {
    pub tag_name: String,
    pub tag_type: String,
}

#[derive(sqlx::FromRow)]
pub struct BookmarkTagRow {
    pub bookmark_id: Uuid,
    pub tag_name: String,
    pub tag_type: String,
}
