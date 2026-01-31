//! # Bookmark Models & Data Transfer Objects
//!
//! This module defines the core data structures used for managing Bookmarks within the Strawberry API.
//!
//! It includes:
//! - **Database Entities**: Mappings to the SQL tables (e.g., [`Bookmark`]).
//! - **API Requests**: Structs for incoming JSON payloads (e.g., [`CreateBookmarkRequest`], [`AddTagRequest`]).
//! - **API Responses**: Structs for outgoing JSON responses (e.g., [`BookmarkView`], [`PresignedUrlResponse`]).
//! - **Query Parameters**: Structs for filtering and pagination (e.g., [`ListBookmarksQuery`]).
//!
//! These types are used extensively by the `routes::bookmark` handler functions and the `database::bookmark` DAL.

use std::fmt;

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use sqlx::FromRow;
use uuid::Uuid;

use utoipa::ToSchema;

use super::Tag;

/// Represents the complete database entity for a User's Bookmark.
///
/// This struct maps directly to the `api.bookmarks` table and contains all
/// metadata, status, and AI-generated content for a saved resource.
#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema)]
pub struct Bookmark {
    /// Unique identifier for the bookmark.
    pub id: Uuid,
    /// The ID of the user who owns this bookmark.
    pub user_id: String,
    /// The original URL of the web page or resource.
    pub original_url: String,
    /// The specific storage key (path) in the S3 bucket.
    pub s3_key: String,
    /// The file extension of the stored content (e.g., html, pdf).
    pub extension: String,
    /// Current processing status (e.g., 'pending_upload', 'completed', 'failed').
    pub status: String,
    /// The raw text content extracted from the file (if applicable).
    pub content_extracted: Option<String>,
    /// An AI-generated summary of the content.
    pub summary: Option<String>,
    /// Error message if the AI analysis failed.
    pub ai_error: Option<String>,
    /// Timestamp when the bookmark was created.
    pub created_at: DateTime<Utc>,
    /// Timestamp when the bookmark was last updated.
    pub updated_at: DateTime<Utc>,
}

/// A detailed view of a single bookmark for API responses.
///
/// Includes the core content location and associated tags.
#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema)]
pub struct BookmarkView {
    /// The S3 key or identifier for the content.
    pub bookmark_content: String,
    /// A list of tags associated with this bookmark.
    pub bookmark_tags: Vec<Tag>,
    /// The AI-generated summary.
    pub summary: Option<String>,
    /// The current status of the bookmark.
    pub status: String,
}

/// Query parameters for filtering and paginating the bookmark list.
#[derive(serde::Deserialize, utoipa::IntoParams)]
pub struct ListBookmarksQuery {
    /// The page number to retrieve (defaults to 1 if omitted).
    pub page: Option<i64>,
    /// The number of items per page (defaults to 10 if omitted).
    pub page_size: Option<i64>,
    /// Filter bookmarks by tag names (comma-separated string).
    pub tags: Option<String>,
    /// Sort order for the results (e.g., "date_desc", "date_asc").
    pub sort: Option<String>,
}

/// A simplified bookmark representation for list views.
///
/// optimized for rendering cards or lists in a UI.
#[derive(Debug, Serialize, Deserialize, FromRow, ToSchema)]
pub struct PreviewBookmark {
    /// The unique identifier.
    pub id: Uuid,
    /// The original URL.
    pub url: String,
    /// Associated tags.
    pub tags: Vec<Tag>,
    /// A brief summary of the content.
    pub summary: Option<String>,
    /// The current status.
    pub status: String,
    /// When the bookmark was created.
    pub created_at: DateTime<Utc>,
}

/// Supported file extensions for bookmark content.
#[derive(Deserialize, ToSchema, Debug)]
#[serde(rename_all = "lowercase")]
pub enum Extension {
    /// HTML web page.
    Html,
    /// Plain text file.
    Txt,
    /// PDF document.
    Pdf,
    /// WebP image.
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

/// Request payload to initiate the creation of a bookmark.
#[derive(Deserialize, ToSchema)]
pub struct CreateBookmarkRequest {
    /// The URL of the page or resource to bookmark.
    pub bookmark_url: String,
    /// The format of the file that will be uploaded.
    pub extension: Extension,
}

/// Response containing the pre-signed URL for uploading content.
#[derive(Serialize, ToSchema)]
pub struct PresignedUrlResponse {
    /// The AWS S3 pre-signed URL where the file should be uploaded (PUT).
    pub upload_url: String,
    /// The S3 key (path) where the file will be stored.
    pub key: String,
}

/// Internal task structure for the analysis message queue.
/// 
/// This is not exposed in the API documentation directly but used for worker communication.
#[derive(Serialize)]
pub struct AnalysisTask {
    /// The ID of the bookmark to analyze.
    pub bookmark_id: Uuid,
    /// The user ID of the owner.
    pub user_id: String,
    /// The S3 key of the content file.
    pub s3_key: String,
}

/// Request payload to notify the system that a file upload has finished.
#[derive(Deserialize, ToSchema)]
pub struct NotifyUploadRequest {
    /// The S3 key of the uploaded file to mark as pending analysis.
    pub s3_key: String,
}

/// Request payload to check if a specific URL is already bookmarked.
#[derive(Deserialize, ToSchema)]
pub struct CheckBookmarkRequest {
    /// The URL to check for existence.
    pub bookmark_url: String,
}

/// Response providing details about an existing bookmark for a URL.
#[derive(Serialize, ToSchema)]
pub struct CheckBookmarkResponse {
    /// The existing bookmark's ID.
    pub id: Uuid,
    /// The original URL.
    pub bookmark_url: String,
    /// The current status of the bookmark.
    pub status: String,
    /// Creation timestamp.
    pub created_at: DateTime<Utc>,
    /// Last update timestamp.
    pub updated_at: DateTime<Utc>,
    /// List of tags associated with the bookmark.
    pub tags: Vec<Tag>,
}

/// Request payload for manually adding a tag to a bookmark.
#[derive(Deserialize, ToSchema)]
pub struct AddTagRequest {
    /// The name of the tag to add.
    pub name: String,
}