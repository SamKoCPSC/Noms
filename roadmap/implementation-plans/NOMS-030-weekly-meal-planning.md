# NOMS-030 — Weekly meal planning implementation plan

The [roadmap item](../issues/NOMS-030-weekly-meal-planning.md) defines the approved v1 scope and acceptance criteria. This plan covers persistence, version resolution, grocery builder handoff, UI workflows and verification.

## 1. Schema and `pgschema` design

Add an additive, owner-scoped `meal_plan_entries` table to `migrations/schema.sql` and a matching test fragment `migrations/meal-plans.sql` loaded by `src/test_utils.rs`:

- Columns:
  - `id BIGSERIAL PRIMARY KEY`
  - `owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE`
  - `week_start DATE NOT NULL` — normalized ISO Monday, enforced by `CONSTRAINT meal_plan_entries_week_monday CHECK (EXTRACT(ISODOW FROM week_start) = 1)`
  - `day_of_week SMALLINT NOT NULL` — `CONSTRAINT meal_plan_entries_day_range CHECK (day_of_week BETWEEN 1 AND 7)`
  - `meal_slot TEXT NOT NULL` — `CONSTRAINT meal_plan_entries_slot_check CHECK (meal_slot IN ('breakfast', 'lunch', 'dinner', 'snack'))`
  - `position INTEGER NOT NULL` — `CONSTRAINT meal_plan_entries_position_non_negative CHECK (position >= 0)`
  - `recipe_id UUID NOT NULL` — **no FK to `recipes`** (matches `grocery_lists` so deleted or private recipes stay readable as unavailable snapshots)
  - `version_number INTEGER NOT NULL` — `CONSTRAINT meal_plan_entries_version_positive CHECK (version_number > 0)`
  - `recipe_title TEXT NOT NULL` — snapshot for unavailable fallback (`char_length(btrim(recipe_title)) BETWEEN 1 AND 500`)
  - `base_servings INTEGER` — nullable snapshot (`base_servings IS NULL OR base_servings BETWEEN 1 AND 10000`)
  - `target_servings INTEGER` — nullable (`target_servings IS NULL OR target_servings BETWEEN 1 AND 10000`), used when `base_servings` is present
  - `batch_count SMALLINT NOT NULL DEFAULT 1` — `CONSTRAINT meal_plan_entries_batch_range CHECK (batch_count BETWEEN 1 AND 100)`, used when `base_servings` is `NULL`
  - `created_at TIMESTAMPTZ NOT NULL DEFAULT now()`
  - `updated_at TIMESTAMPTZ NOT NULL DEFAULT now()`
- Index: `CREATE INDEX IF NOT EXISTS idx_meal_plan_entries_owner_week ON meal_plan_entries(owner_id, week_start, day_of_week, meal_slot, position, id);`
- Explicitly name every `CHECK` constraint so `pgschema` matches constraints deterministically across fresh and upgraded databases without name-shift drift.
- Existing `migrations/runtime-grants.sql` grants `SELECT, INSERT, UPDATE, DELETE` on all tables in `public` to the runtime role; verify the incremental `pgschema` upgrade plan against `main` passes `scripts/check-schema-plan.sh` with zero drops and is idempotent on re-plan.
- Enforce bounded per-owner quotas in transactions (e.g., max 56 entries per week and bounded total active entries per owner) to align with existing Kitchen quotas.

## 2. Live version resolution and mutations

Create `src/meal_plan.rs` (shared contracts and pure aggregation/date helpers), `src/db/meal_plan.rs` (owner-scoped atomic persistence) and server functions in `src/api/meal_plan.rs` (or `src/pages/meal_plan.rs` following Kitchen patterns):

- **ISO week helpers**: Pure `week_start_for(NaiveDate) -> NaiveDate` normalizing any date to its ISO Monday, plus query-param parsing (`?week=YYYY-MM-DD`).
- **Load week**: Fetch entries for `(owner_id, week_start)` ordered by `(day_of_week, meal_slot, position, id)`. Join/resolve each distinct `recipe_id` against `recipes` (gated by `user_id = owner OR visibility IN ('public', 'unlisted')`) and `recipe_versions`:
  - Return availability state per entry: `Available { latest_version_number, current_title, current_servings }` (when both recipe access and pinned `version_number` exist) or `Unavailable`.
  - When `latest_version_number > entry.version_number`, the UI surfaces **Update to vN**.
- **Mutations** (all account-bound with `use_form_account()` and owner-scoped):
  - `add_meal_plan_entry`: verify recipe + `version_number` access, snapshot `title` and `base_servings` from that version's snapshot, default `target_servings = base_servings` (or `batch_count = 1` when unscaled), append at `MAX(position) + 1` in `(week_start, day_of_week, meal_slot)`.
  - `update_meal_plan_entry`: update `target_servings` / `batch_count`, or move `(day_of_week, meal_slot, position)` atomically with gap-free position compaction in source and destination slots.
  - `duplicate_meal_plan_entry`: copy an entry (preserving pinned version and servings/batch count) to a chosen `(week_start, day_of_week, meal_slot)`.
  - `update_meal_plan_entry_version`: manually advance an entry to the recipe's current version, updating `version_number`, `recipe_title` and `base_servings` (retaining `target_servings` when `base_servings` remains set, or resetting to `batch_count = 1` / new `base_servings` if scaled vs. unscaled changed).
  - `copy_meal_plan_week`: copy entries from `source_week_start` to `target_week_start` in one transaction, appending after existing entries in each `(day_of_week, meal_slot)`, preserving pinned versions, checking live accessibility to skip unavailable entries and returning `{ copied_count, skipped_unavailable_count }`.
  - `remove_meal_plan_entry`: delete entry and compact remaining positions in its slot.

## 3. Grocery builder extension and handoff

Extend `src/grocery.rs`, `src/db/grocery.rs` and `src/pages/grocery.rs` without breaking existing saved grocery lists:

- Add optional serde-defaulted fields to `RecipeSelection` and `GrocerySource`:
  - `#[serde(default, skip_serializing_if = "Option::is_none")] pub version_number: Option<i32>`
  - `#[serde(default, skip_serializing_if = "Option::is_none")] pub batch_count: Option<i32>`
  - `#[serde(default, skip_serializing_if = "Option::is_none")] pub meal_count: Option<i32>` (display provenance in the builder, e.g., `6 servings · 2 meals` or `2× · 2 meals`)
- Extend `db::grocery::preview_source` to accept `version_number: Option<i32>`:
  - Always enforce recipe access (`user_id = owner OR visibility IN ('public', 'unlisted')`).
  - When `version_number` is `Some(v)`, read `title`, `servings` and `ingredients` from `recipe_versions.snapshot` for `(recipe_id, v)`.
- Extend scaling in `src/grocery.rs`:
  - When `base_servings` is `None` and `batch_count` is `Some(n)` with `n > 1`, scale numeric ingredient amounts by `n` (mirroring serving-ratio scaling) and preserve unscaleable text with clear provenance.
- Pure meal-plan aggregation helper:
  - Given selected `day_of_week` values (`1..=7`), filter out unavailable entries (collecting skipped count/titles for a banner).
  - Group available entries by `(recipe_id, version_number)` preserving first-seen order:
    - Sum `target_servings` when `base_servings.is_some()`.
    - Sum `batch_count` when `base_servings.is_none()`.
    - Track `meal_count` for display.
  - Keep distinct versions of the same recipe as separate sources in the builder.
- Route `/kitchen/grocery-lists/new/from-meal-plan/:week` (with query param e.g. `?days=1,2,3,4,5,6,7`) loads the aggregated previews into the existing `GroceryListNew` workspace, reusing pantry selection, missing-only mode, optional-ingredient toggle, substitute swaps and independent list persistence.

## 4. UI and navigation

- **Kitchen tab**: Add `KitchenView::MealPlan` (`Meal plan`) to `src/components/kitchen.rs` alongside **Pantry** and **Grocery lists**, remembering the last visited `?week=` while switching tabs within the session.
- **Meal plan page (`src/pages/meal_plan.rs`, `assets/meal-plan.css`)**:
  - Header bar: ISO week range label, **Prev / This week / Next**, native `<input type="date">` jump, **Copy week** trigger and **Generate grocery list** popover (Mon–Sun toggle chips + **Full week** / **Mon–Wed** / **Thu–Sun** presets).
  - 7-day grid (desktop) / stacked day cards (mobile), each containing **Breakfast**, **Lunch**, **Dinner**, **Snack** slots with an inline **+ Add meal** recipe picker (reusing existing accessible recipe search).
  - Meal cards: linked title (to pinned version when available), version pill (`v2`), **Update to vN** button when outdated, **Unavailable** badge when deleted/private, inline servings or `N×` batch stepper, **Move**, **Duplicate**, up/down reorder and **Remove** actions.
  - Desktop drag-and-drop between day/slot cells delegating to the same `update_meal_plan_entry` move handler as keyboard/mobile controls.
- **Recipe quick-add**: Add **Add to meal plan** button + `SharedModal` in `src/pages/recipe_detail.rs` (main recipe toolbar, inheriting current scaler servings if scaled; and `RecipeVersionDetail` toolbar, pre-pinning that version).

## 5. Verification

- **Database & pure unit tests** (`cargo test --features server`):
  - ISO week normalization, day-range filtering, repeated `(recipe_id, version_number)` summing (both servings and unscaled batch counts), and separate-version preservation.
  - Owner isolation, access revocation (deleted or made-private recipes render unavailable and are skipped in grocery handoff and Copy Week), manual version update, position compaction on move/remove, and Copy Week append semantics.
  - Grocery builder backward compatibility with legacy `RecipeSelection` / `GrocerySource` payloads without `version_number` or `batch_count`.
- **Schema & checks**: `cargo fmt --check`, `cargo check` / `cargo clippy` (server + wasm with `-D warnings`), live incremental `pgschema` upgrade dry-run + `scripts/check-schema-plan.sh` + idempotency check.
- **Browser verification** (Chromium):
  - Plan meals across slots, reload, edit servings, move/reorder (keyboard + drag-and-drop), copy week, quick-add from a scaled recipe detail page and a historical version page, trigger **Update to vN** after editing a recipe, and generate an independent grocery list for a Mon–Wed subset with a pantry selected.
