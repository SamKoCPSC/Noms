
CREATE TABLE IF NOT EXISTS recipe_comments (
    is_attempt BOOLEAN NOT NULL DEFAULT false
        CONSTRAINT recipe_comments_attempt_top_level CHECK (NOT is_attempt OR parent_id IS NULL),
    request_id UUID NOT NULL,
    moderation_hidden BOOLEAN NOT NULL DEFAULT false,
    UNIQUE (author_id, request_id),
    id BIGSERIAL PRIMARY KEY,
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL,
    parent_id BIGINT,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    body TEXT CHECK (body IS NULL OR char_length(body) BETWEEN 1 AND 2000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (recipe_id, id),
    FOREIGN KEY (recipe_id, parent_id) REFERENCES recipe_comments(recipe_id, id),
    FOREIGN KEY (recipe_id, version_number) REFERENCES recipe_versions(recipe_id, version_number) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_recipe_comments_thread
    ON recipe_comments(recipe_id, parent_id, id);

CREATE INDEX IF NOT EXISTS idx_recipe_attempts
    ON recipe_comments(recipe_id, id DESC) WHERE is_attempt AND body IS NOT NULL AND NOT moderation_hidden;

-- Immutable photo order. A post can have at most five distinct attachments.
CREATE TABLE IF NOT EXISTS comment_media_refs (
    comment_id BIGINT NOT NULL REFERENCES recipe_comments(id) ON DELETE CASCADE,
    position SMALLINT NOT NULL CHECK (position BETWEEN 1 AND 5),
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (comment_id, position),
    UNIQUE (comment_id, asset_id)
);
CREATE INDEX IF NOT EXISTS idx_comment_media_refs_asset ON comment_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS recipe_likes (
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (recipe_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_likes_user ON recipe_likes(user_id);

CREATE TABLE IF NOT EXISTS recipe_comment_likes (
    comment_id BIGINT NOT NULL REFERENCES recipe_comments(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (comment_id, user_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_comment_likes_user ON recipe_comment_likes(user_id);
