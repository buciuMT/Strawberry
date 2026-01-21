use axum::response::{IntoResponse, Response};
use reqwest::StatusCode;
use sqlx::PgPool;
use strawberry_foundation::secret::Secret;

use crate::database::bookmark;

pub trait Config {
    fn db_connection_url(&self) -> &Secret<String>;
    fn db_max_connections(&self) -> u32;
}

#[derive(Debug, thiserror::Error)]
pub enum Error {
    #[error(transparent)]
    Unexpected(#[from] sqlx::Error),

    #[error("resource not found")]
    NotFound,
}

impl IntoResponse for Error {
    fn into_response(self) -> Response {
        let (status, message) = match self {
            Error::NotFound => (StatusCode::NOT_FOUND, "Resource not found"),
            Error::Unexpected(ref e) => {
                tracing::error!(error = %e, "internal_db_error");
                (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    "An internal database error occurred",
                )
            }
        };

        (status, message).into_response()
    }
}

#[derive(Debug, Clone)]
pub struct Db {
    pool: PgPool,
    pub bookmarks: bookmark::BookmarkHub,
}

impl Db {
    #[tracing::instrument(skip_all)]
    pub async fn from_config(config: &impl Config) -> Result<Self, Error> {
        let pool = sqlx::postgres::PgPoolOptions::new()
            .max_connections(config.db_max_connections())
            .connect(config.db_connection_url().expose())
            .await?;

        tracing::info!("db.connected");

        Ok(Db {
            pool: pool.clone(),
            bookmarks: bookmark::BookmarkHub::new(pool),
        })
    }

    #[tracing::instrument(skip(conn))]
    pub async fn new(conn: &str) -> Result<Self, sqlx::Error> {
        let pool = sqlx::postgres::PgPoolOptions::new()
            .max_connections(50)
            .connect(conn)
            .await?;

        tracing::info!("db.connected");

        Ok(Db {
            pool: pool.clone(),
            bookmarks: bookmark::BookmarkHub::new(pool),
        })
    }

    pub fn pool(&self) -> &sqlx::Pool<sqlx::Postgres> {
        &self.pool
    }

    pub async fn ping(&self) -> Result<(), sqlx::Error> {
        sqlx::query("SELECT 1").execute(&self.pool).await?;
        Ok(())
    }

    pub async fn tx<'db>(&'db self) -> Result<sqlx::PgTransaction<'db>, Error> {
        self.pool.begin().await.map_err(Error::Unexpected)
    }
}
