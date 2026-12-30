-- NOMS Schema
-- Applied declaratively by pgschema using an extension-enabled plan database.
-- Additive-only: never DROP or ALTER existing columns.
-- All statements are idempotent (IF NOT EXISTS) for safe repeated application.
--
-- PREREQUISITES: Run migrations/extensions.sql first to install required extensions
-- (pgcrypto, pg_cron, pg_search).

-- Core user table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(30) UNIQUE NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    avatar_url TEXT,
    avatar_original_url TEXT,
    avatar_edit JSONB,
    bio TEXT,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Achievement events have a stable subject (discovery key or domain UUID).
-- Subject IDs survive deletion of the original item, but never the account.
CREATE TABLE IF NOT EXISTS achievement_events (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind VARCHAR(64) NOT NULL CHECK (kind <> ''),
    subject VARCHAR(100) NOT NULL CHECK (subject <> ''),
    PRIMARY KEY (user_id, kind, subject)
);

CREATE TABLE IF NOT EXISTS achievement_unlocks (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_key VARCHAR(100) NOT NULL CHECK (achievement_key <> ''),
    unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, achievement_key)
);

-- Display names are public identities: ignore case and surrounding spaces.
CREATE UNIQUE INDEX IF NOT EXISTS users_display_name_unique
ON users (lower(btrim(display_name)));

CREATE INDEX IF NOT EXISTS idx_users_search
ON users USING bm25 (
    id,
    (username::pdb.simple('alias=user_username_words')),
    (username::pdb.ngram(2, 20, 'alias=user_username_partial')),
    (display_name::pdb.simple('alias=user_display_name_words')),
    (display_name::pdb.ngram(2, 20, 'alias=user_display_name_partial')),
    (bio::pdb.simple('alias=user_bio_words'))
)
WITH (key_field = 'id');

-- OAuth provider accounts linked to users
CREATE TABLE IF NOT EXISTS oauth_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    provider VARCHAR(20) NOT NULL CONSTRAINT valid_oauth_provider CHECK (provider IN ('google', 'apple', 'github')),
    provider_user_id VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    email_verified BOOLEAN NOT NULL DEFAULT FALSE,
    profile_data JSONB,
    refresh_token TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_used_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(provider, provider_user_id)
);

CREATE INDEX IF NOT EXISTS idx_oauth_accounts_email ON oauth_accounts(email);

-- Foreign key lookup + CASCADE delete performance
CREATE INDEX IF NOT EXISTS idx_oauth_accounts_user_id ON oauth_accounts(user_id);

-- Short-lived auth state for OAuth CSRF protection (~10 min TTL)
-- Expiry is enforced application-side; pg_cron handles periodic cleanup.
CREATE TABLE IF NOT EXISTS auth_states (
    id VARCHAR(64) PRIMARY KEY,
    redirect_uri TEXT NOT NULL,
    provider TEXT NOT NULL,
    code_verifier TEXT,
    browser_binding_digest BYTEA NOT NULL
        CHECK (octet_length(browser_binding_digest) = 32),
    purpose TEXT NOT NULL CHECK (purpose IN ('login', 'link')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    user_id UUID
);

-- Index for periodic cleanup of expired auth states (pg_cron DELETE WHERE created_at < ...)
CREATE INDEX IF NOT EXISTS idx_auth_states_created_at ON auth_states(created_at);

CREATE TABLE IF NOT EXISTS account_restrictions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    applied_by UUID REFERENCES users(id) ON DELETE SET NULL,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT statement_timestamp(),
    reason TEXT NOT NULL CHECK (char_length(btrim(reason)) BETWEEN 1 AND 2000),
    ends_at TIMESTAMPTZ CHECK (ends_at > applied_at),
    lifted_at TIMESTAMPTZ,
    lifted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    lift_reason TEXT CHECK (char_length(btrim(lift_reason)) BETWEEN 1 AND 2000),
    CHECK ((lifted_at IS NULL) = (lift_reason IS NULL))
);
CREATE INDEX IF NOT EXISTS idx_account_restrictions_user
    ON account_restrictions(user_id, id DESC);

-- Server-side sessions: JWT token is a reference to this table row.
-- The JWT `sub` claim is the session `id`; `verify_session` looks up the row
-- to get the `user_id` and check `revoked` / `expires_at`.
CREATE TABLE IF NOT EXISTS sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '15 minutes'),
    refreshed_at TIMESTAMPTZ,
    revoked BOOLEAN NOT NULL DEFAULT FALSE
);

-- Lookup by session id (from JWT `sub` claim)
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);

-- Cleanup of expired + revoked sessions (pg_cron)
-- Note: partial index with NOW() is not allowed (NOW() is STABLE, not IMMUTABLE).
-- The pg_cron cleanup query uses: WHERE (revoked = TRUE OR expires_at < NOW()) AND created_at < NOW() - INTERVAL '24 hours'
-- This index covers the revoked=true case efficiently.
CREATE INDEX IF NOT EXISTS idx_sessions_cleanup ON sessions(expires_at, revoked)
    WHERE revoked = TRUE;

-- First-class managed media identity and object-deletion authority. Holder
-- references below, rather than uploader lifetime or document URL scans,
-- determine whether an asset is live.
CREATE TABLE IF NOT EXISTS media_assets (
    id UUID PRIMARY KEY,
    uploader_id UUID REFERENCES users(id) ON DELETE SET NULL,
    purpose TEXT NOT NULL CHECK (purpose IN ('recipe', 'collection_cover', 'avatar')),
    full_url TEXT NOT NULL,
    thumbnail_url TEXT NOT NULL,
    original_url TEXT,
    full_key TEXT NOT NULL UNIQUE,
    thumbnail_key TEXT NOT NULL UNIQUE,
    original_key TEXT UNIQUE,
    -- Deleted variant keys remain reserved, as for fully deleted assets.
    -- Set only after storage removes the original and thumbnail.
    avatar_crop_only BOOLEAN NOT NULL DEFAULT FALSE CHECK (NOT avatar_crop_only OR purpose = 'avatar'),
    capability_digest BYTEA UNIQUE CHECK (
        capability_digest IS NULL OR octet_length(capability_digest) = 32
    ),
    lifecycle TEXT NOT NULL DEFAULT 'uncommitted'
        CHECK (lifecycle IN ('uncommitted', 'retained', 'delete_claimed', 'deleted')),
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    retained_at TIMESTAMPTZ,
    delete_claimed_at TIMESTAMPTZ,
    deleted_at TIMESTAMPTZ,
    cleanup_checked_at TIMESTAMPTZ,
    delete_failure TEXT,
    CHECK (full_url <> thumbnail_url),
    CHECK (full_key <> thumbnail_key),
    CHECK (original_url IS NULL OR original_url <> full_url),
    CHECK (original_url IS NULL OR original_url <> thumbnail_url),
    CHECK (original_key IS NULL OR original_key <> full_key),
    CHECK (original_key IS NULL OR original_key <> thumbnail_key),
    CHECK (
        (purpose IN ('recipe', 'collection_cover')
            AND original_url IS NULL
            AND original_key IS NULL
            AND capability_digest IS NOT NULL
            AND expires_at IS NOT NULL)
        OR
        (purpose = 'avatar'
            AND original_url IS NOT NULL
            AND original_key IS NOT NULL
            AND capability_digest IS NULL
            AND expires_at IS NULL)
    )
);

CREATE INDEX IF NOT EXISTS idx_media_assets_uploader_lifecycle
    ON media_assets(uploader_id, lifecycle);
CREATE INDEX IF NOT EXISTS idx_media_assets_expiry
    ON media_assets(expires_at, created_at, id) WHERE lifecycle = 'uncommitted';
CREATE INDEX IF NOT EXISTS idx_media_assets_cleanup_claimed
    ON media_assets((cleanup_checked_at IS NOT NULL), cleanup_checked_at, created_at, id)
    WHERE lifecycle = 'delete_claimed';
CREATE INDEX IF NOT EXISTS idx_media_assets_cleanup_retained
    ON media_assets((cleanup_checked_at IS NOT NULL), cleanup_checked_at, created_at, id)
    WHERE lifecycle = 'retained';

-- ── Recipe management ──────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    commentary TEXT,
    prep_time_minutes INT,
    cook_time_minutes INT,
    servings INT,
    ingredients JSONB NOT NULL DEFAULT '[]'::jsonb,
    instructions JSONB NOT NULL DEFAULT '[]'::jsonb,
    equipment JSONB NOT NULL DEFAULT '[]'::jsonb,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    visibility VARCHAR(20) NOT NULL DEFAULT 'private'
        CONSTRAINT valid_recipe_visibility CHECK (visibility IN ('private', 'unlisted', 'public')),
    -- During a moderation hide, visibility stays private and this stores the owner's current choice.
    visibility_after_restore VARCHAR(20)
        CONSTRAINT valid_hidden_recipe_visibility CHECK (
            visibility_after_restore IS NULL OR
            (visibility='private' AND visibility_after_restore IN ('private','unlisted','public'))
        ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- All saved recipes reserve a name, regardless of visibility. Drafts live separately.
CREATE UNIQUE INDEX IF NOT EXISTS idx_recipes_owner_title_unique
ON recipes (user_id, (lower(btrim(regexp_replace(title, '[[:space:]]+', ' ', 'g')))));

CREATE INDEX IF NOT EXISTS idx_recipes_search
ON recipes USING bm25 (
    id,
    (title::pdb.simple('alias=recipe_title_words')),
    (title::pdb.ngram(2, 15, 'alias=recipe_title_partial')),
    (description::pdb.simple('alias=recipe_description_words')),
    (description::pdb.ngram(2, 15, 'alias=recipe_description_partial')),
    -- Search only authored ingredient fields. Keep in sync with INGREDIENTS_WORDS.
    (jsonb_path_query_array(
        ingredients || jsonb_path_query_array(ingredients, '$[*].substitutes[*]'),
        'strict $[*].keyvalue() ? (@.key == "name" || @.key == "amount" || @.key == "unit" ||
                                   @.key == "text_before" || @.key == "text_after").value'
    )::pdb.simple('alias=recipe_ingredients_words')),
    (jsonb_path_query_array(instructions, 'strict $.**.text')::pdb.simple('alias=recipe_instructions_words'))
)
WITH (key_field = 'id');

CREATE TABLE IF NOT EXISTS recipe_tags (
    recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
    tag VARCHAR(100) NOT NULL,
    PRIMARY KEY (recipe_id, tag)
);

-- Immutable full snapshots for every published recipe revision.
CREATE TABLE IF NOT EXISTS recipe_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    version_number INTEGER NOT NULL CHECK (version_number > 0),
    snapshot JSONB NOT NULL,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (recipe_id, version_number)
);

CREATE INDEX IF NOT EXISTS idx_recipe_versions_recipe
    ON recipe_versions(recipe_id, version_number DESC);

-- Mutable, owner-only work in progress. Existing recipes have one draft per
-- owner/recipe pair; users may keep multiple new-recipe drafts.
CREATE TABLE IF NOT EXISTS recipe_drafts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    base_version_number INTEGER CHECK (base_version_number IS NULL OR base_version_number > 0),
    snapshot JSONB NOT NULL,
    revision BIGINT NOT NULL DEFAULT 0,
    forked_from_recipe_id UUID REFERENCES recipes(id) ON DELETE SET NULL,
    forked_from_version_number INTEGER CHECK (
        forked_from_version_number IS NULL OR forked_from_version_number > 0
    ),
    forked_from_title VARCHAR(255),
    fork_message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_recipe_drafts_user
    ON recipe_drafts(user_id, updated_at DESC);

CREATE UNIQUE INDEX IF NOT EXISTS idx_recipe_drafts_existing_recipe
    ON recipe_drafts(user_id, recipe_id)
    WHERE recipe_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS fork_relationships (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_recipe_id UUID REFERENCES recipes(id) ON DELETE SET NULL,
    forked_recipe_id UUID REFERENCES recipes(id) ON DELETE SET NULL,
    forked_by UUID REFERENCES users(id) ON DELETE SET NULL,
    parent_relationship_id UUID REFERENCES fork_relationships(id) ON DELETE SET NULL,
    original_recipe_key UUID,
    forked_recipe_key UUID,
    forked_version_number INTEGER CHECK (
        forked_version_number IS NULL OR forked_version_number > 0
    ),
    original_title VARCHAR(255) NOT NULL,
    forked_title VARCHAR(255),
    original_owner_id UUID,
    original_owner_username VARCHAR(30),
    original_visibility VARCHAR(20) CHECK (
        original_visibility IS NULL OR original_visibility IN ('private', 'unlisted', 'public')
    ),
    forked_owner_id UUID,
    forked_owner_username VARCHAR(30),
    forked_visibility VARCHAR(20) CHECK (
        forked_visibility IS NULL OR forked_visibility IN ('private', 'unlisted', 'public')
    ),
    message TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_forks_original ON fork_relationships(original_recipe_id);
CREATE INDEX IF NOT EXISTS idx_forks_result ON fork_relationships(forked_recipe_id);
CREATE INDEX IF NOT EXISTS idx_forks_original_key ON fork_relationships(original_recipe_key);
CREATE UNIQUE INDEX IF NOT EXISTS idx_forks_result_key
    ON fork_relationships(forked_recipe_key) WHERE forked_recipe_key IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_forks_original_version_cursor
    ON fork_relationships(
        (COALESCE(original_recipe_key, original_recipe_id)),
        forked_version_number,
        id
    );
CREATE INDEX IF NOT EXISTS idx_forks_result_cursor
    ON fork_relationships(
        (COALESCE(forked_recipe_key, forked_recipe_id)),
        id
    );
CREATE INDEX IF NOT EXISTS idx_forks_parent ON fork_relationships(parent_relationship_id);

CREATE INDEX IF NOT EXISTS idx_recipe_tags_tag ON recipe_tags(tag);

CREATE INDEX IF NOT EXISTS idx_recipes_user_id ON recipes(user_id);
CREATE INDEX IF NOT EXISTS idx_recipes_created_at ON recipes(created_at DESC);

-- Partial index for public recipe discovery (explore page)
CREATE INDEX IF NOT EXISTS idx_recipes_visibility_created ON recipes(visibility, created_at DESC)
    WHERE visibility = 'public';

-- ── Recipe collections ─────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    parent_collection_id UUID,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    image JSONB CHECK (image IS NULL OR jsonb_typeof(image) = 'object'),
    visibility VARCHAR(20) NOT NULL DEFAULT 'private'
        CHECK (visibility IN ('private', 'unlisted', 'public')),
    sort_order INTEGER NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (id, owner_id),
    CHECK (parent_collection_id IS NULL OR parent_collection_id <> id),
    FOREIGN KEY (parent_collection_id, owner_id)
        REFERENCES collections(id, owner_id) ON DELETE CASCADE,
    CHECK (btrim(name) <> '')
);

-- Holder-specific foreign keys make media liveness an indexed relational
-- invariant. Cascading holder deletion removes only that holder's grant.
CREATE TABLE IF NOT EXISTS recipe_media_refs (
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (recipe_id, asset_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_media_refs_asset
    ON recipe_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS recipe_version_media_refs (
    recipe_version_id UUID NOT NULL REFERENCES recipe_versions(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (recipe_version_id, asset_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_version_media_refs_asset
    ON recipe_version_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS recipe_draft_media_refs (
    recipe_draft_id UUID NOT NULL REFERENCES recipe_drafts(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (recipe_draft_id, asset_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_draft_media_refs_asset
    ON recipe_draft_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS collection_media_refs (
    collection_id UUID PRIMARY KEY REFERENCES collections(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT
);
CREATE INDEX IF NOT EXISTS idx_collection_media_refs_asset
    ON collection_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS avatar_media_refs (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT
);
CREATE INDEX IF NOT EXISTS idx_avatar_media_refs_asset
    ON avatar_media_refs(asset_id);

CREATE INDEX IF NOT EXISTS idx_collections_owner_updated
    ON collections(owner_id, updated_at DESC);

-- Partial index for public collection discovery.
CREATE INDEX IF NOT EXISTS idx_collections_public_updated
    ON collections(updated_at DESC, id)
    WHERE visibility = 'public';

CREATE INDEX IF NOT EXISTS idx_collections_parent_order
    ON collections(owner_id, parent_collection_id, sort_order, lower(name));

CREATE UNIQUE INDEX IF NOT EXISTS idx_collections_sibling_name
    ON collections(owner_id, parent_collection_id, lower(name))
    NULLS NOT DISTINCT;

-- Owner-wide names also prevent ambiguous labels across folders.
CREATE UNIQUE INDEX IF NOT EXISTS idx_collections_owner_name_unique
ON collections (owner_id, (lower(btrim(regexp_replace(name, '[[:space:]]+', ' ', 'g')))));

CREATE INDEX IF NOT EXISTS idx_collections_search
ON collections USING bm25 (
    id,
    (name::pdb.simple('alias=collection_name_words')),
    (name::pdb.ngram(2, 15, 'alias=collection_name_partial')),
    (description::pdb.simple('alias=collection_description_words')),
    (description::pdb.ngram(2, 15, 'alias=collection_description_partial'))
)
WITH (key_field = 'id');

CREATE TABLE IF NOT EXISTS collection_recipes (
    collection_id UUID NOT NULL REFERENCES collections(id) ON DELETE CASCADE,
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    sort_order INTEGER NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (collection_id, recipe_id)
);

CREATE INDEX IF NOT EXISTS idx_collection_recipes_order
    ON collection_recipes(collection_id, sort_order, created_at);

CREATE INDEX IF NOT EXISTS idx_collection_recipes_recipe_id
    ON collection_recipes(recipe_id);

-- ── Independent grocery lists (NOMS-018) ──────────────────────────────────
-- Shared by the declarative schema and isolated database fixtures.
CREATE TABLE IF NOT EXISTS grocery_lists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL CHECK (btrim(name) <> ''),
    note VARCHAR(500) NOT NULL DEFAULT '',
    request_id UUID NOT NULL,
    request_hash VARCHAR(64) NOT NULL CHECK (length(request_hash) = 64),
    sources JSONB NOT NULL DEFAULT '[]'::jsonb
        CHECK (jsonb_typeof(sources) = 'array' AND jsonb_array_length(sources) <= 20
               AND octet_length(sources::text) <= 2097152),
    revision BIGINT NOT NULL DEFAULT 0 CHECK (revision >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (owner_id, request_id)
);
CREATE INDEX IF NOT EXISTS idx_grocery_lists_owner_order
    ON grocery_lists(owner_id, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS grocery_list_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    list_id UUID NOT NULL REFERENCES grocery_lists(id) ON DELETE CASCADE,
    name VARCHAR(500) NOT NULL CHECK (btrim(name) <> ''),
    amount VARCHAR(64) NOT NULL DEFAULT '',
    unit VARCHAR(64) NOT NULL DEFAULT '',
    original JSONB CHECK (original IS NULL OR jsonb_typeof(original) = 'object'),
    contributions JSONB NOT NULL DEFAULT '[]'::jsonb
        CHECK (jsonb_typeof(contributions) = 'array' AND jsonb_array_length(contributions) <= 4000
               AND octet_length(contributions::text) <= 2097152),
    checked BOOLEAN NOT NULL DEFAULT FALSE,
    position INTEGER NOT NULL CHECK (position >= 0),
    revision BIGINT NOT NULL DEFAULT 0 CHECK (revision >= 0),
    add_key UUID,
    add_hash VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (list_id, position),
    UNIQUE (list_id, add_key),
    CHECK ((add_key IS NULL AND add_hash IS NULL) OR
           (add_key IS NOT NULL AND add_hash IS NOT NULL AND length(add_hash) = 64))
);

-- NOMS-018 pantry inventory; shared with isolated PostgreSQL fixtures.
CREATE TABLE IF NOT EXISTS kitchen_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL CHECK (btrim(name) <> ''),
    note VARCHAR(500) NOT NULL DEFAULT '',
    revision BIGINT NOT NULL DEFAULT 0 CHECK (revision >= 0),
    request_id UUID NOT NULL,
    request_hash VARCHAR(64) NOT NULL CHECK (length(request_hash) = 64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (owner_id, request_id)
);
CREATE INDEX IF NOT EXISTS idx_kitchen_profiles_owner_order
ON kitchen_profiles (owner_id, created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS pantry_ingredients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES kitchen_profiles(id) ON DELETE CASCADE,
    name VARCHAR(500) NOT NULL CHECK (btrim(name) <> ''),
    amount VARCHAR(64) NOT NULL DEFAULT '',
    unit VARCHAR(64) NOT NULL DEFAULT '',
    quantity_zero BOOLEAN NOT NULL DEFAULT FALSE,
    available BOOLEAN NOT NULL DEFAULT TRUE,
    position INTEGER NOT NULL CHECK (position >= 0),
    revision BIGINT NOT NULL DEFAULT 0 CHECK (revision >= 0),
    add_key UUID,
    add_hash VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (profile_id, position),
    UNIQUE (profile_id, add_key),
    CHECK ((add_key IS NULL AND add_hash IS NULL) OR
           (add_key IS NOT NULL AND add_hash IS NOT NULL AND length(add_hash) = 64))
);

CREATE TABLE IF NOT EXISTS pantry_equipment (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    profile_id UUID NOT NULL REFERENCES kitchen_profiles(id) ON DELETE CASCADE,
    name VARCHAR(500) NOT NULL CHECK (btrim(name) <> ''),
    available BOOLEAN NOT NULL DEFAULT TRUE,
    position INTEGER NOT NULL CHECK (position >= 0),
    revision BIGINT NOT NULL DEFAULT 0 CHECK (revision >= 0),
    add_key UUID,
    add_hash VARCHAR(64),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (profile_id, position),
    UNIQUE (profile_id, add_key),
    CHECK ((add_key IS NULL AND add_hash IS NULL) OR
           (add_key IS NOT NULL AND add_hash IS NOT NULL AND length(add_hash) = 64))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_grocery_lists_owner_name_unique
ON grocery_lists (owner_id, (lower(btrim(regexp_replace(name, '[[:space:]]+', ' ', 'g')))));

CREATE UNIQUE INDEX IF NOT EXISTS idx_kitchen_profiles_owner_name_unique
ON kitchen_profiles (owner_id, (lower(btrim(regexp_replace(name, '[[:space:]]+', ' ', 'g')))));

-- NOMS-030 weekly meal planning; shared with isolated PostgreSQL fixtures.
-- Per-account meal slots start with Breakfast, Lunch, Dinner, Snack on first use;
-- users can add, rename, reorder, or archive slots without orphaning past weeks.
CREATE TABLE IF NOT EXISTS meal_plan_slots (
    id BIGSERIAL PRIMARY KEY,
    owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL
        CONSTRAINT meal_plan_slots_name_length CHECK (char_length(btrim(name)) BETWEEN 1 AND 40),
    position SMALLINT NOT NULL
        CONSTRAINT meal_plan_slots_position_non_negative CHECK (position >= 0),
    archived_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (id, owner_id)
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_meal_plan_slots_owner_active_name
    ON meal_plan_slots (owner_id, lower(btrim(name)))
    WHERE archived_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_meal_plan_slots_owner_order
    ON meal_plan_slots (owner_id, position, id)
    WHERE archived_at IS NULL;

-- No FK to recipes: deleted or private recipes remain visible as Unavailable snapshots.
CREATE TABLE IF NOT EXISTS meal_plan_entries (
    id BIGSERIAL PRIMARY KEY,
    owner_id UUID NOT NULL,
    week_start DATE NOT NULL
        CONSTRAINT meal_plan_entries_week_monday CHECK ((week_start - DATE '2000-01-03') % 7 = 0),
    day_of_week SMALLINT NOT NULL
        CONSTRAINT meal_plan_entries_day_range CHECK (day_of_week BETWEEN 1 AND 7),
    slot_id BIGINT NOT NULL,
    position INTEGER NOT NULL
        CONSTRAINT meal_plan_entries_position_non_negative CHECK (position >= 0),
    recipe_id UUID NOT NULL,
    version_number INTEGER NOT NULL
        CONSTRAINT meal_plan_entries_version_positive CHECK (version_number > 0),
    recipe_title TEXT NOT NULL
        CONSTRAINT meal_plan_entries_title_length CHECK (char_length(btrim(recipe_title)) BETWEEN 1 AND 500),
    base_servings INTEGER
        CONSTRAINT meal_plan_entries_base_servings_range CHECK (base_servings IS NULL OR base_servings BETWEEN 1 AND 10000),
    target_servings INTEGER
        CONSTRAINT meal_plan_entries_target_servings_range CHECK (target_servings IS NULL OR target_servings BETWEEN 1 AND 10000),
    batch_count SMALLINT NOT NULL DEFAULT 1
        CONSTRAINT meal_plan_entries_batch_range CHECK (batch_count BETWEEN 1 AND 100),
    CONSTRAINT meal_plan_entries_servings_mode CHECK (
        (base_servings IS NOT NULL AND target_servings IS NOT NULL AND batch_count = 1)
        OR (base_servings IS NULL AND target_servings IS NULL)
    ),
    CONSTRAINT meal_plan_entries_slot_owner_fkey
        FOREIGN KEY (slot_id, owner_id) REFERENCES meal_plan_slots(id, owner_id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_meal_plan_entries_owner_week
    ON meal_plan_entries(owner_id, week_start, day_of_week, slot_id, position, id);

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

CREATE INDEX IF NOT EXISTS idx_recipe_comments_search
ON recipe_comments USING bm25 (
    id,
    (body::pdb.simple('alias=comment_body_words'))
)
WITH (key_field = 'id');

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

CREATE TABLE IF NOT EXISTS commenting_restrictions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    applied_by UUID REFERENCES users(id) ON DELETE SET NULL,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT statement_timestamp(),
    reason TEXT NOT NULL CHECK (char_length(btrim(reason)) BETWEEN 1 AND 2000),
    ends_at TIMESTAMPTZ CHECK (ends_at > applied_at),
    lifted_at TIMESTAMPTZ,
    lifted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    lift_reason TEXT CHECK (char_length(btrim(lift_reason)) BETWEEN 1 AND 2000),
    CHECK ((lifted_at IS NULL) = (lift_reason IS NULL))
);
CREATE INDEX IF NOT EXISTS idx_commenting_restrictions_user
    ON commenting_restrictions(user_id, id DESC);

CREATE TYPE comment_review_status AS ENUM (
    'collecting', 'queued', 'flagged', 'unflagged', 'uncertain',
    'reviewing', 'upheld', 'dismissed', 'autoupheld', 'autodismissed'
);

-- comment_id is a historical identifier: deleting a leaf must not erase its reports.
CREATE TABLE IF NOT EXISTS comment_review_cases (
    id BIGSERIAL PRIMARY KEY,
    recipe_id UUID NOT NULL REFERENCES recipes(id) ON DELETE CASCADE,
    comment_id BIGINT NOT NULL,
    status comment_review_status NOT NULL DEFAULT 'collecting',
    reported_parent_id BIGINT,
    claimant UUID REFERENCES users(id) ON DELETE SET NULL,
    revision BIGINT NOT NULL DEFAULT 0,
    queued_at TIMESTAMPTZ,
    resolved_at TIMESTAMPTZ,
    CHECK (resolved_at IS NULL OR queued_at IS NOT NULL)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_comment_review_active
    ON comment_review_cases(comment_id) WHERE resolved_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_comment_review_queue
    ON comment_review_cases(queued_at, id) WHERE queued_at IS NOT NULL AND resolved_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_comment_review_history
    ON comment_review_cases(comment_id, id DESC);

-- Case evidence survives removal of the comment, including a deleted leaf.
CREATE TABLE IF NOT EXISTS comment_case_media_refs (
    case_id BIGINT NOT NULL REFERENCES comment_review_cases(id) ON DELETE CASCADE,
    position SMALLINT NOT NULL CHECK (position BETWEEN 1 AND 5),
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (case_id, position)
);
CREATE INDEX IF NOT EXISTS idx_comment_case_media_refs_asset ON comment_case_media_refs(asset_id);

-- Opening a case directly preserves the evidence independently of member reports.
CREATE TABLE IF NOT EXISTS comment_case_openings (
    case_id BIGINT PRIMARY KEY REFERENCES comment_review_cases(id) ON DELETE CASCADE,
    moderator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    reason TEXT NOT NULL CHECK (char_length(trim(reason)) BETWEEN 1 AND 2000),
    opened_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    observed_body TEXT NOT NULL,
    recipe_version INTEGER NOT NULL,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS comment_review_events (
    id BIGSERIAL PRIMARY KEY,
    case_id BIGINT NOT NULL REFERENCES comment_review_cases(id) ON DELETE CASCADE,
    actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action TEXT NOT NULL CHECK (action IN ('claimed','released','upheld','dismissed','upheld and hid comment',
        'reversed decision','reversed decision and restored comment')),
    rationale TEXT NOT NULL CHECK (char_length(rationale) <= 2000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_comment_review_events_case ON comment_review_events(case_id,id);

CREATE TABLE IF NOT EXISTS comment_reports (
    id BIGSERIAL PRIMARY KEY,
    case_id BIGINT NOT NULL REFERENCES comment_review_cases(id) ON DELETE CASCADE,
    reporter_id UUID REFERENCES users(id) ON DELETE SET NULL,
    -- Retain attribution after comment deletion; anonymize it on account deletion.
    reported_author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    reason TEXT NOT NULL CHECK (char_length(trim(reason)) BETWEEN 1 AND 500),
    reported_body TEXT NOT NULL,
    recipe_version INTEGER NOT NULL,
    reported_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (case_id, reporter_id)
);

CREATE TABLE IF NOT EXISTS recipe_publishing_restrictions (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    applied_by UUID REFERENCES users(id) ON DELETE SET NULL,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT statement_timestamp(),
    reason TEXT NOT NULL CHECK (char_length(btrim(reason)) BETWEEN 1 AND 2000),
    ends_at TIMESTAMPTZ CHECK (ends_at > applied_at),
    lifted_at TIMESTAMPTZ,
    lifted_by UUID REFERENCES users(id) ON DELETE SET NULL,
    lift_reason TEXT CHECK (char_length(btrim(lift_reason)) BETWEEN 1 AND 2000),
    CHECK ((lifted_at IS NULL) = (lift_reason IS NULL))
);
CREATE INDEX IF NOT EXISTS idx_recipe_publishing_restrictions_user
    ON recipe_publishing_restrictions(user_id, id DESC);

-- Keep the reported publication available for review after edits or recipe deletion.
CREATE TABLE IF NOT EXISTS recipe_report_versions (
    id BIGSERIAL PRIMARY KEY,
    recipe_id UUID REFERENCES recipes(id) ON DELETE SET NULL,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    version_number INTEGER NOT NULL CHECK (version_number > 0),
    snapshot JSONB NOT NULL,
    UNIQUE (recipe_id, version_number)
);

CREATE TABLE IF NOT EXISTS recipe_report_media_refs (
    evidence_id BIGINT NOT NULL REFERENCES recipe_report_versions(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES media_assets(id) ON DELETE RESTRICT,
    PRIMARY KEY (evidence_id, asset_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_report_media_refs_asset
    ON recipe_report_media_refs(asset_id);

CREATE TABLE IF NOT EXISTS recipe_reports (
    id BIGSERIAL PRIMARY KEY,
    evidence_id BIGINT NOT NULL REFERENCES recipe_report_versions(id),
    reporter_id UUID REFERENCES users(id) ON DELETE SET NULL,
    moderator_opened BOOLEAN NOT NULL DEFAULT false,
    opened_by UUID REFERENCES users(id) ON DELETE SET NULL,
    CHECK ((moderator_opened AND reporter_id IS NULL) OR (NOT moderator_opened AND opened_by IS NULL)),
    reason TEXT NOT NULL CHECK (char_length(trim(reason)) BETWEEN 1 AND 2000),
    reported_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','upheld','dismissed')),
    reviewer_id UUID REFERENCES users(id) ON DELETE SET NULL,
    rationale TEXT CHECK (char_length(trim(rationale)) BETWEEN 1 AND 2000),
    resolved_at TIMESTAMPTZ,
    hid_recipe BOOLEAN NOT NULL DEFAULT false CHECK (NOT hid_recipe OR status='upheld'),
    restored_at TIMESTAMPTZ,
    restored_by UUID REFERENCES users(id) ON DELETE SET NULL,
    restoration_reason TEXT CHECK (char_length(trim(restoration_reason)) BETWEEN 1 AND 2000),
    CHECK ((restored_at IS NULL) = (restoration_reason IS NULL) AND (restored_at IS NULL OR hid_recipe)),
    CHECK ((status='queued' AND resolved_at IS NULL AND rationale IS NULL)
        OR (status IN ('upheld','dismissed') AND resolved_at IS NOT NULL AND rationale IS NOT NULL)),
    UNIQUE (evidence_id, reporter_id)
);
CREATE INDEX IF NOT EXISTS idx_recipe_reports_queue ON recipe_reports ((resolved_at IS NULL), id);

-- Keep the public profile as seen at submission. Account deletion unlinks the
-- account but preserves this evidence and its managed avatar for review.
CREATE TABLE IF NOT EXISTS user_reports (
    id BIGSERIAL PRIMARY KEY,
    subject_id UUID REFERENCES users(id) ON DELETE SET NULL,
    reporter_id UUID REFERENCES users(id) ON DELETE SET NULL,
    username VARCHAR(30) NOT NULL,
    display_name VARCHAR(100) NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    avatar_asset_id UUID REFERENCES media_assets(id) ON DELETE RESTRICT,
    category TEXT NOT NULL CHECK (category IN ('harassment','impersonation','spam','inappropriate','other')),
    reason TEXT NOT NULL CHECK (char_length(btrim(reason)) BETWEEN 1 AND 2000),
    reported_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    status TEXT NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','upheld','dismissed')),
    reviewer_id UUID REFERENCES users(id) ON DELETE SET NULL,
    rationale TEXT CHECK (char_length(btrim(rationale)) BETWEEN 1 AND 2000),
    resolved_at TIMESTAMPTZ,
    CHECK (subject_id <> reporter_id),
    CHECK (reviewer_id <> subject_id AND reviewer_id <> reporter_id),
    CHECK ((status='queued' AND resolved_at IS NULL AND rationale IS NULL AND reviewer_id IS NULL)
        OR (status <> 'queued' AND resolved_at IS NOT NULL AND rationale IS NOT NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_reports_pending
    ON user_reports(subject_id, reporter_id) WHERE resolved_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_user_reports_queue ON user_reports ((resolved_at IS NULL), id);
CREATE INDEX IF NOT EXISTS idx_user_reports_avatar ON user_reports(avatar_asset_id)
    WHERE avatar_asset_id IS NOT NULL;

-- NOMS-032: In-app notifications and delivery preferences
CREATE TABLE IF NOT EXISTS notification_preferences (
    user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    in_app_recipe_comments BOOLEAN NOT NULL DEFAULT TRUE,
    in_app_recipe_forks BOOLEAN NOT NULL DEFAULT TRUE,
    in_app_likes BOOLEAN NOT NULL DEFAULT TRUE,
    in_app_achievements BOOLEAN NOT NULL DEFAULT TRUE,
    in_app_app_updates BOOLEAN NOT NULL DEFAULT TRUE,
    email_recipe_comments BOOLEAN NOT NULL DEFAULT TRUE,
    email_recipe_forks BOOLEAN NOT NULL DEFAULT TRUE,
    email_likes BOOLEAN NOT NULL DEFAULT FALSE,
    email_newsletter BOOLEAN NOT NULL DEFAULT FALSE,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL,
    actor_id UUID REFERENCES users(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    target_url TEXT,
    target_recipe_id UUID,
    target_comment_id BIGINT,
    dedupe_key TEXT,
    read_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT notifications_kind_check CHECK (
        kind IN (
            'welcome',
            'recipe_comment',
            'comment_reply',
            'cooking_attempt',
            'recipe_fork',
            'recipe_like',
            'comment_like',
            'achievement_unlocked',
            'unfamiliar_sign_in',
            'moderation_notice',
            'app_update'
        )
    ),
    CONSTRAINT notifications_title_nonempty_check CHECK (char_length(btrim(title)) BETWEEN 1 AND 200),
    CONSTRAINT notifications_body_len_check CHECK (char_length(body) <= 500),
    CONSTRAINT notifications_target_url_check CHECK (target_url IS NULL OR (target_url LIKE '/%' AND target_url NOT LIKE '//%'))
);

CREATE INDEX IF NOT EXISTS notifications_user_id_idx
    ON notifications (user_id, id DESC);

CREATE INDEX IF NOT EXISTS notifications_user_unread_idx
    ON notifications (user_id, id DESC)
    WHERE read_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS notifications_user_dedupe_idx
    ON notifications (user_id, dedupe_key)
    WHERE dedupe_key IS NOT NULL;

CREATE TABLE IF NOT EXISTS user_known_signin_contexts (
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    context_hash TEXT NOT NULL,
    country_code TEXT,
    device_family TEXT NOT NULL DEFAULT 'Unknown device',
    first_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, context_hash),
    CONSTRAINT signin_contexts_hash_len_check CHECK (char_length(context_hash) = 64),
    CONSTRAINT signin_contexts_country_check CHECK (country_code IS NULL OR char_length(country_code) BETWEEN 2 AND 8),
    CONSTRAINT signin_contexts_device_len_check CHECK (char_length(device_family) BETWEEN 1 AND 80)
);

CREATE INDEX IF NOT EXISTS user_known_signin_contexts_last_seen_idx
    ON user_known_signin_contexts (user_id, last_seen_at DESC);

CREATE TABLE IF NOT EXISTS app_announcements (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    target_url TEXT,
    recipient_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT app_announcements_title_check CHECK (char_length(btrim(title)) BETWEEN 1 AND 160),
    CONSTRAINT app_announcements_body_check CHECK (char_length(btrim(body)) BETWEEN 1 AND 500),
    CONSTRAINT app_announcements_url_check CHECK (target_url IS NULL OR (target_url LIKE '/%' AND target_url NOT LIKE '//%'))
);

CREATE TABLE IF NOT EXISTS newsletters (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    author_id UUID REFERENCES users(id) ON DELETE SET NULL,
    subject TEXT NOT NULL,
    heading TEXT NOT NULL,
    body TEXT NOT NULL,
    action_label TEXT,
    target_url TEXT,
    recipient_count INTEGER NOT NULL DEFAULT 0,
    archived_sent_count INTEGER NOT NULL DEFAULT 0,
    archived_failed_count INTEGER NOT NULL DEFAULT 0,
    archived_skipped_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT newsletters_subject_check CHECK (char_length(btrim(subject)) BETWEEN 1 AND 160),
    CONSTRAINT newsletters_heading_check CHECK (char_length(btrim(heading)) BETWEEN 1 AND 160),
    CONSTRAINT newsletters_body_check CHECK (char_length(btrim(body)) BETWEEN 1 AND 8000),
    CONSTRAINT newsletters_action_label_check CHECK (
        action_label IS NULL OR char_length(btrim(action_label)) BETWEEN 1 AND 60
    ),
    CONSTRAINT newsletters_url_check CHECK (
        target_url IS NULL OR (target_url LIKE '/%' AND target_url NOT LIKE '//%')
    ),
    CONSTRAINT newsletters_counts_check CHECK (
        recipient_count >= 0
        AND archived_sent_count >= 0
        AND archived_failed_count >= 0
        AND archived_skipped_count >= 0
    )
);

CREATE TABLE IF NOT EXISTS email_outbox (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    recipient_email TEXT NOT NULL,
    kind TEXT NOT NULL,
    subject TEXT NOT NULL,
    heading TEXT NOT NULL,
    body TEXT NOT NULL DEFAULT '',
    action_label TEXT,
    target_url TEXT,
    target_recipe_id UUID,
    target_comment_id BIGINT,
    newsletter_id BIGINT REFERENCES newsletters(id) ON DELETE SET NULL,
    unsubscribe_category TEXT,
    dedupe_key TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    attempts INTEGER NOT NULL DEFAULT 0,
    next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    locked_until TIMESTAMPTZ,
    last_error TEXT,
    provider_message_id TEXT,
    sent_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT email_outbox_kind_check CHECK (
        kind IN (
            'welcome',
            'recipe_comment',
            'comment_reply',
            'cooking_attempt',
            'recipe_fork',
            'recipe_like',
            'comment_like',
            'unfamiliar_sign_in',
            'moderation_notice',
            'account_deleted',
            'newsletter'
        )
    ),
    CONSTRAINT email_outbox_status_check CHECK (
        status IN ('pending', 'sending', 'sent', 'failed', 'skipped')
    ),
    CONSTRAINT email_outbox_unsub_cat_check CHECK (
        unsubscribe_category IS NULL OR unsubscribe_category IN (
            'recipe_comments',
            'recipe_forks',
            'likes',
            'newsletter'
        )
    ),
    CONSTRAINT email_outbox_subject_check CHECK (char_length(btrim(subject)) BETWEEN 1 AND 240),
    CONSTRAINT email_outbox_heading_check CHECK (char_length(btrim(heading)) BETWEEN 1 AND 240),
    CONSTRAINT email_outbox_body_len_check CHECK (char_length(body) <= 8000),
    CONSTRAINT email_outbox_url_check CHECK (
        target_url IS NULL OR (target_url LIKE '/%' AND target_url NOT LIKE '//%')
    ),
    CONSTRAINT email_outbox_attempts_check CHECK (attempts >= 0)
);

CREATE INDEX IF NOT EXISTS email_outbox_due_idx
    ON email_outbox (next_attempt_at ASC, id ASC)
    WHERE status IN ('pending', 'sending');

CREATE UNIQUE INDEX IF NOT EXISTS email_outbox_dedupe_idx
    ON email_outbox (dedupe_key)
    WHERE dedupe_key IS NOT NULL;

CREATE INDEX IF NOT EXISTS email_outbox_user_id_idx
    ON email_outbox (user_id)
    WHERE user_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS email_outbox_newsletter_id_idx
    ON email_outbox (newsletter_id)
    WHERE newsletter_id IS NOT NULL;

-- NOMS-017: maintained ingredient suggestions. The seed CLI owns these rows;
-- authored recipe text and optional IDs remain in existing JSON snapshots.
CREATE TABLE IF NOT EXISTS vocabulary_entries (
    id UUID PRIMARY KEY,
    dimension TEXT NOT NULL CHECK (dimension IN ('ingredient')),
    locale TEXT NOT NULL CHECK (locale IN ('en')),
    label TEXT NOT NULL CHECK (length(btrim(label)) BETWEEN 1 AND 200),
    normalized_label TEXT NOT NULL CHECK (length(normalized_label) > 0),
    description TEXT NOT NULL CHECK (length(description) <= 2000),
    status TEXT NOT NULL CHECK (status IN ('active', 'retired')),
    definition JSONB NOT NULL CHECK (jsonb_typeof(definition) = 'object'),
    recipe_count BIGINT NOT NULL DEFAULT 0 CHECK (recipe_count >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_vocabulary_active_label
    ON vocabulary_entries (dimension, locale, normalized_label text_pattern_ops)
    WHERE status = 'active';

-- NOMS-034. Artwork is optional and independent of the autocomplete index.
CREATE TABLE IF NOT EXISTS vocabulary_icons (
    id TEXT PRIMARY KEY CHECK (id ~ '^[a-z0-9-]{1,80}$'),
    svg TEXT NOT NULL CHECK (octet_length(svg) BETWEEN 1 AND 16384),
    digest TEXT NOT NULL CHECK (digest = encode(sha256(convert_to(svg, 'UTF8')), 'hex'))
);

CREATE TABLE IF NOT EXISTS vocabulary_ingredient_icons (
    entry_id UUID PRIMARY KEY REFERENCES vocabulary_entries(id),
    icon_id TEXT NOT NULL REFERENCES vocabulary_icons(id)
);

-- Equipment identities are validated against the local catalog by the seeder.
CREATE TABLE IF NOT EXISTS vocabulary_equipment_icons (
    equipment_id UUID PRIMARY KEY,
    icon_id TEXT NOT NULL REFERENCES vocabulary_icons(id)
);

CREATE TABLE IF NOT EXISTS vocabulary_aliases (
    entry_id UUID NOT NULL REFERENCES vocabulary_entries(id) ON DELETE RESTRICT,
    alias TEXT NOT NULL CHECK (length(btrim(alias)) BETWEEN 1 AND 200),
    normalized_alias TEXT NOT NULL CHECK (length(normalized_alias) > 0),
    PRIMARY KEY (entry_id, normalized_alias)
);
-- Aliases may be ambiguous across entries; do not enforce global uniqueness.
CREATE INDEX IF NOT EXISTS idx_vocabulary_alias_prefix
    ON vocabulary_aliases (normalized_alias text_pattern_ops, entry_id);

CREATE TABLE IF NOT EXISTS vocabulary_sources (
    id TEXT PRIMARY KEY,
    definition JSONB NOT NULL CHECK (jsonb_typeof(definition) = 'object')
);
CREATE TABLE IF NOT EXISTS vocabulary_source_mappings (
    entry_id UUID NOT NULL REFERENCES vocabulary_entries(id) ON DELETE RESTRICT,
    source_id TEXT NOT NULL REFERENCES vocabulary_sources(id) ON DELETE RESTRICT,
    external_id TEXT NOT NULL,
    relationship TEXT NOT NULL CHECK (relationship IN ('exact', 'broader', 'narrower', 'related')),
    PRIMARY KEY (entry_id, source_id, external_id, relationship)
);
CREATE TABLE IF NOT EXISTS vocabulary_seed_runs (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    checksum TEXT NOT NULL CHECK (length(checksum) = 64),
    entry_count INTEGER NOT NULL CHECK (entry_count > 0),
    applied_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Only current public published recipes contribute; private/unlisted recipes,
-- drafts and immutable versions never influence global popularity.
-- Unknown IDs remain valid recipe history and are ignored until seeded.
CREATE OR REPLACE FUNCTION ingredient_vocabulary_ids(ingredients JSONB)
RETURNS UUID[] LANGUAGE sql IMMUTABLE PARALLEL SAFE
SET search_path = pg_catalog
AS $$
    SELECT COALESCE(array_agg(DISTINCT CASE
        WHEN item->>'vocabulary_id' ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        THEN (item->>'vocabulary_id')::uuid END), '{}'::uuid[])
    FROM jsonb_array_elements(CASE WHEN jsonb_typeof(ingredients) = 'array'
        THEN ingredients ELSE '[]'::jsonb END) AS item
$$;

CREATE OR REPLACE FUNCTION maintain_ingredient_recipe_counts()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path = pg_catalog
AS $$
DECLARE
    old_ids UUID[] := '{}';
    new_ids UUID[] := '{}';
    change RECORD;
BEGIN
    -- Shared by recipe writers, exclusive for reconciliation/seed loading.
    -- Take this before vocabulary row locks. Updates use a stable UUID order.
    PERFORM pg_advisory_xact_lock_shared(170018);
    IF TG_OP <> 'INSERT' THEN
        IF OLD.visibility = 'public' THEN
            old_ids := public.ingredient_vocabulary_ids(OLD.ingredients);
        END IF;
    END IF;
    IF TG_OP <> 'DELETE' THEN
        IF NEW.visibility = 'public' THEN
            new_ids := public.ingredient_vocabulary_ids(NEW.ingredients);
        END IF;
    END IF;
    FOR change IN
        SELECT id, sum(delta) AS delta FROM (
            SELECT unnest(new_ids) AS id, 1 AS delta
            UNION ALL
            SELECT unnest(old_ids) AS id, -1 AS delta
        ) AS changes
        WHERE id IS NOT NULL
        GROUP BY id HAVING sum(delta) <> 0 ORDER BY id
    LOOP
        UPDATE public.vocabulary_entries
        SET recipe_count = recipe_count + change.delta
        WHERE id = change.id AND dimension = 'ingredient';
    END LOOP;
    RETURN NULL;
END
$$;

CREATE TRIGGER ingredient_recipe_counts
AFTER INSERT OR UPDATE OF ingredients, visibility OR DELETE ON recipes
FOR EACH ROW EXECUTE FUNCTION maintain_ingredient_recipe_counts();
