-- Add up migration script here
CREATE TYPE api.tag_origin AS ENUM ('ai', 'manual');

CREATE TABLE api.tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL, 
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, name) 
);

CREATE TABLE api.bookmark_tags (
    bookmark_id UUID NOT NULL REFERENCES api.bookmarks(id) ON DELETE CASCADE,
    tag_id UUID NOT NULL REFERENCES api.tags(id) ON DELETE CASCADE,
    origin api.tag_origin NOT NULL DEFAULT 'manual',
    PRIMARY KEY (bookmark_id, tag_id)
);

GRANT ALL PRIVILEGES ON TABLE api.tags TO stbry;
GRANT ALL PRIVILEGES ON TABLE api.bookmark_tags TO stbry;