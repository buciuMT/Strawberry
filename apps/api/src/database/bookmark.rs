use crate::{
    db::Error,
    models::{Bookmark, Tag},
};
use sqlx::PgPool;
use uuid::Uuid;

use crate::models::BookmarkTagRow;

#[derive(Debug, Clone)]
pub struct BookmarkHub {
    pool: PgPool,
}
impl BookmarkHub {
    pub fn new(pool: PgPool) -> Self {
        Self { pool }
    }

    pub async fn get_by_id_and_owner(&self, id: Uuid, user_id: &str) -> Result<Bookmark, Error> {
        sqlx::query_as::<sqlx::Postgres, Bookmark>(
            r#"
            SELECT 
                id, user_id, original_url, s3_key, extension, 
                status::text as status, 
                content_extracted, summary, ai_error, created_at, updated_at
            FROM api.bookmarks 
            WHERE id = $1 AND user_id = $2
            "#,
        )
        .bind(id)
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .map_err(|e| match e {
            sqlx::Error::RowNotFound => Error::NotFound,
            _ => Error::Unexpected(e.into()),
        })
    }

    pub async fn get_tags_for_bookmark(&self, bookmark_id: Uuid) -> Result<Vec<Tag>, Error> {
        sqlx::query_as::<sqlx::Postgres, Tag>(
            r#"
            SELECT 
                t.name as tag_name, 
                bt.origin::text as tag_type
            FROM api.tags t
            JOIN api.bookmark_tags bt ON t.id = bt.tag_id
            WHERE bt.bookmark_id = $1
            "#,
        )
        .bind(bookmark_id)
        .fetch_all(&self.pool)
        .await
        .map_err(Error::Unexpected)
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

    pub async fn list_bookmarks(
        &self,
        user_id: &str,
        limit: i64,
        offset: i64,
        tags: Option<Vec<String>>,
    ) -> Result<Vec<Bookmark>, Error> {
        sqlx::query_as::<_, Bookmark>(
            r#"
            SELECT DISTINCT 
                b.id, 
                b.user_id, 
                b.original_url, 
                b.s3_key, 
                b.extension, 
                b.status::text as status,
                b.content_extracted, 
                b.summary, 
                b.ai_error, 
                b.created_at, 
                b.updated_at
            FROM api.bookmarks b
            LEFT JOIN api.bookmark_tags bt ON b.id = bt.bookmark_id
            LEFT JOIN api.tags t ON bt.tag_id = t.id
            WHERE b.user_id = $1 
              AND ($2::TEXT[] IS NULL OR t.name = ANY($2))
            ORDER BY b.created_at DESC
            LIMIT $3 OFFSET $4
            "#,
        )
        .bind(user_id)
        .bind(tags)
        .bind(limit)
        .bind(offset)
        .fetch_all(&self.pool)
        .await
        .map_err(Error::Unexpected)
    }

    pub async fn get_tags_for_list(&self, ids: &[Uuid]) -> Result<Vec<(Uuid, Tag)>, Error> {
        let rows = sqlx::query_as::<_, BookmarkTagRow>(
            r#"
            SELECT 
                bt.bookmark_id,
                t.name as tag_name,
                bt.origin::text as tag_type
            FROM api.tags t
            JOIN api.bookmark_tags bt ON t.id = bt.tag_id
            WHERE bt.bookmark_id = ANY($1)
            "#,
        )
        .bind(ids)
        .fetch_all(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        Ok(rows
            .into_iter()
            .map(|r| {
                (
                    r.bookmark_id,
                    Tag {
                        tag_name: r.tag_name,
                        tag_type: r.tag_type,
                    },
                )
            })
            .collect())
    }

    pub async fn get_by_url_and_owner(
        &self,
        url: &String,
        user_id: &str,
    ) -> Result<Bookmark, Error> {
        sqlx::query_as::<sqlx::Postgres, Bookmark>(
            r#"
            SELECT 
                id, user_id, original_url, s3_key, extension, 
                status::text as status, 
                content_extracted, summary, ai_error, created_at, updated_at
            FROM api.bookmarks 
            WHERE original_url = $1 AND user_id = $2
            "#,
        )
        .bind(url)
        .bind(user_id)
        .fetch_one(&self.pool)
        .await
        .map_err(|e| match e {
            sqlx::Error::RowNotFound => Error::NotFound,
            _ => Error::Unexpected(e.into()),
        })
    }

    pub async fn delete(&self, id: Uuid) -> Result<(), Error> {
        sqlx::query(
            r#"
            DELETE FROM api.bookmarks WHERE id = $1
            "#,
        )
        .bind(id)
        .execute(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        Ok(())
    }

    pub async fn add_tag(
        &self,
        bookmark_id: Uuid,
        user_id: &str,
        tag_name: &str,
    ) -> Result<(), Error> {
        let tag_id: Uuid = sqlx::query_scalar(
            r#"
            WITH inserted_tag AS (
                INSERT INTO api.tags (user_id, name)
                VALUES ($1, $2)
                ON CONFLICT (user_id, name) DO NOTHING
                RETURNING id
            )
            SELECT id FROM inserted_tag
            UNION
            SELECT id FROM api.tags WHERE user_id = $1 AND name = $2
            "#,
        )
        .bind(user_id)
        .bind(tag_name)
        .fetch_one(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        sqlx::query(
            r#"
            INSERT INTO api.bookmark_tags (bookmark_id, tag_id, origin)
            VALUES ($1, $2, 'manual')
            ON CONFLICT (bookmark_id, tag_id) DO NOTHING
            "#,
        )
        .bind(bookmark_id)
        .bind(tag_id)
        .execute(&self.pool)
        .await
        .map_err(Error::Unexpected)?;

        Ok(())
    }

    pub async fn remove_tag(
        &self,
        bookmark_id: Uuid,
        user_id: &str,
        tag_name: &str,
    ) -> Result<(), Error> {
        let mut tx = self.pool.begin().await.map_err(Error::Unexpected)?;

        let tag_id_row: Option<(Uuid,)> = sqlx::query_as(
            r#"
            SELECT id FROM api.tags WHERE user_id = $1 AND name = $2
            "#,
        )
        .bind(user_id)
        .bind(tag_name)
        .fetch_optional(&mut *tx)
        .await
        .map_err(Error::Unexpected)?;

        if let Some((tag_id,)) = tag_id_row {
            sqlx::query(
                r#"
                DELETE FROM api.bookmark_tags
                WHERE bookmark_id = $1 AND tag_id = $2
                "#,
            )
            .bind(bookmark_id)
            .bind(tag_id)
            .execute(&mut *tx)
            .await
            .map_err(Error::Unexpected)?;

            sqlx::query(
                r#"
                DELETE FROM api.tags
                WHERE id = $1
                AND NOT EXISTS (
                    SELECT 1 FROM api.bookmark_tags WHERE tag_id = $1
                )
                "#,
            )
            .bind(tag_id)
            .execute(&mut *tx)
            .await
            .map_err(Error::Unexpected)?;
        }

        tx.commit().await.map_err(Error::Unexpected)?;

        Ok(())
    }
}
