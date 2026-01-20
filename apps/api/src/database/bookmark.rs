use crate::db::Error;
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
            VALUES ($1::TEXT, $2, $3, $4, $5)
            "#,
        )
        .bind(user_id)
        .bind(original_url)
        .bind(s3_key)
        .bind(extension)
        .bind("pending")
        .execute(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        Ok(())
    }

    pub async fn mark_as_completed(&self, s3_key: &str) -> Result<(), Error> {
        sqlx::query(
            "UPDATE api.bookmarks SET status = 'completed', updated_at = NOW() WHERE s3_key = $1",
        )
        .bind(s3_key)
        .execute(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        Ok(())
    }
}
