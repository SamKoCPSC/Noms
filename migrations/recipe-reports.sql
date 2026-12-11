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
