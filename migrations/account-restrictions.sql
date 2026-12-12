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
