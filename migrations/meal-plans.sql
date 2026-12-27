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
