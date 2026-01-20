-- Add up migration script here
CREATE TYPE api.bookmark_status AS ENUM ('pending_upload', 'pending_analysis', 'completed', 'failed');

ALTER TABLE api.bookmarks 
    DROP COLUMN status; 

ALTER TABLE api.bookmarks 
    ADD COLUMN status api.bookmark_status NOT NULL DEFAULT 'pending_upload',
    ADD COLUMN summary TEXT,
    ADD COLUMN ai_error TEXT; 