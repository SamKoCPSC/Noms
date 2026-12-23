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
