-- Add up migration script here
CREATE TABLE api."bookmarks" (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL, 
    original_url TEXT NOT NULL,
    s3_key TEXT NOT NULL UNIQUE,
    extension TEXT NOT NULL, 
    status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'completed', 'failed'
    content_extracted TEXT, 
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_bookmarks_user_id ON api."bookmarks"(user_id);
CREATE INDEX idx_bookmarks_s3_key ON api."bookmarks"(s3_key);
