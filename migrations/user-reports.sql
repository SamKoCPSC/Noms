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
