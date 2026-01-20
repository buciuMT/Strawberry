use crate::{db::Error, models::Bookmark};
use sqlx::PgPool;

#[derive(Debug, Clone)]
pub struct BookmarkHub {
    pool: PgPool,
}
impl BookmarkHub {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn create_pending_bookmark(
        &self,
        user_id: &str,
        original_url: &str,
        s3_key: &str,
        extension: &str,
    ) -> Result<(), Error> {
        sqlx::query(
            r#"
            INSERT INTO api.bookmarks (user_id, original_url, s3_key, extension, status)
            VALUES ($1, $2, $3, $4, $5::api.bookmark_status)
            "#,
        )
        .bind(user_id)
        .bind(original_url)
        .bind(s3_key)
        .bind(extension)
        .bind("pending_upload") 
        .execute(&self.pool)
        .await
        .map_err(Error::Unexpected)?;
    
        Ok(())
    }

    pub async fn transition_to_analysis(&self, s3_key: &str) -> Result<Bookmark, Error> {
        sqlx::query_as::<_, Bookmark>(
            r#"
            UPDATE api.bookmarks 
            SET status = 'pending_analysis', updated_at = NOW() 
            WHERE s3_key = $1 AND status = 'pending_upload'
            RETURNING 
                id, 
                user_id, 
                original_url, 
                s3_key, 
                extension, 
                status::text as status, -- Cast the Enum to text
                content_extracted, 
                summary, 
                ai_error, 
                created_at, 
                updated_at
            "#,
        )
        .bind(s3_key)
        .fetch_one(&self.pool)
        .await
        .map_err(Error::Unexpected)
    }
}
