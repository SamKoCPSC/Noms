//! Owner-scoped, transactional persistence for NOMS-030 weekly meal planning.
use crate::db::diff::RecipeSnapshot;
use crate::grocery::MAX_SERVINGS;
use crate::meal_plan::*;
use chrono::NaiveDate;
use sqlx::{PgConnection, PgPool, Row};
use std::collections::{HashMap, HashSet};
use uuid::Uuid;

#[derive(Debug)]
pub enum MealPlanError {
    Missing,
    Invalid(String),
    Limit(String),
    Database(sqlx::Error),
}

impl std::fmt::Display for MealPlanError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            Self::Missing => f.write_str("Meal plan item not found."),
            Self::Invalid(msg) | Self::Limit(msg) => f.write_str(msg),
            Self::Database(error) => {
                tracing::warn!(error = %error, "Meal plan database operation failed");
                f.write_str("Your meal plan could not be saved. Please retry.")
            }
        }
    }
}

impl From<sqlx::Error> for MealPlanError {
    fn from(error: sqlx::Error) -> Self {
        Self::Database(error)
    }
}

async fn lock_owner(tx: &mut PgConnection, owner: Uuid) -> Result<(), MealPlanError> {
    sqlx::query_scalar::<_, Uuid>("SELECT id FROM users WHERE id = $1 FOR UPDATE")
        .bind(owner)
        .fetch_optional(tx)
        .await?
        .ok_or(MealPlanError::Missing)?;
    Ok(())
}

/// Seed default slots once for a brand-new account. Caller must hold `lock_owner`.
async fn ensure_default_slots_tx(tx: &mut PgConnection, owner: Uuid) -> Result<(), MealPlanError> {
    let has_any: bool =
        sqlx::query_scalar("SELECT EXISTS(SELECT 1 FROM meal_plan_slots WHERE owner_id = $1)")
            .bind(owner)
            .fetch_one(&mut *tx)
            .await?;
    if !has_any {
        for (pos, name) in DEFAULT_SLOT_NAMES.iter().enumerate() {
            sqlx::query(
                "INSERT INTO meal_plan_slots (owner_id, name, position) VALUES ($1, $2, $3)",
            )
            .bind(owner)
            .bind(name)
            .bind(pos as i16)
            .execute(&mut *tx)
            .await?;
        }
    }
    Ok(())
}

async fn fetch_active_slots_tx(
    conn: &mut PgConnection,
    owner: Uuid,
) -> Result<Vec<MealSlot>, MealPlanError> {
    Ok(sqlx::query_as::<_, MealSlot>(
        "SELECT id, name, position, archived_at IS NOT NULL AS archived
         FROM meal_plan_slots
         WHERE owner_id = $1 AND archived_at IS NULL
         ORDER BY position, id",
    )
    .bind(owner)
    .fetch_all(conn)
    .await?)
}

async fn ensure_default_slots_lazy(
    tx: &mut PgConnection,
    owner: Uuid,
) -> Result<(), MealPlanError> {
    let has_any: bool =
        sqlx::query_scalar("SELECT EXISTS(SELECT 1 FROM meal_plan_slots WHERE owner_id = $1)")
            .bind(owner)
            .fetch_one(&mut *tx)
            .await?;
    if !has_any {
        lock_owner(tx, owner).await?;
        ensure_default_slots_tx(tx, owner).await?;
    }
    Ok(())
}

async fn next_slot_position(
    tx: &mut PgConnection,
    owner: Uuid,
    week_start: NaiveDate,
    day_of_week: i16,
    slot_id: i64,
) -> Result<i32, MealPlanError> {
    Ok(sqlx::query_scalar(
        "SELECT COALESCE(MAX(position), -1) + 1
         FROM meal_plan_entries
         WHERE owner_id = $1 AND week_start = $2 AND day_of_week = $3 AND slot_id = $4",
    )
    .bind(owner)
    .bind(week_start)
    .bind(day_of_week)
    .bind(slot_id)
    .fetch_one(tx)
    .await?)
}

struct NewEntryRow<'a> {
    owner: Uuid,
    week_start: NaiveDate,
    day_of_week: i16,
    slot_id: i64,
    position: i32,
    recipe_id: Uuid,
    version_number: i32,
    recipe_title: &'a str,
    base_servings: Option<i32>,
    target_servings: Option<i32>,
    batch_count: i16,
}

async fn insert_entry_tx(
    tx: &mut PgConnection,
    row: NewEntryRow<'_>,
) -> Result<i64, MealPlanError> {
    Ok(sqlx::query_scalar(
        "INSERT INTO meal_plan_entries
            (owner_id, week_start, day_of_week, slot_id, position,
             recipe_id, version_number, recipe_title, base_servings, target_servings, batch_count)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING id",
    )
    .bind(row.owner)
    .bind(row.week_start)
    .bind(row.day_of_week)
    .bind(row.slot_id)
    .bind(row.position)
    .bind(row.recipe_id)
    .bind(row.version_number)
    .bind(row.recipe_title)
    .bind(row.base_servings)
    .bind(row.target_servings)
    .bind(row.batch_count)
    .fetch_one(tx)
    .await?)
}

pub async fn list_active_slots(pool: &PgPool, owner: Uuid) -> Result<Vec<MealSlot>, MealPlanError> {
    let mut tx = pool.begin().await?;
    ensure_default_slots_lazy(&mut tx, owner).await?;
    let slots = fetch_active_slots_tx(&mut tx, owner).await?;
    tx.commit().await?;
    Ok(slots)
}

async fn compact_slot_positions(
    tx: &mut PgConnection,
    owner: Uuid,
    week_start: NaiveDate,
    day_of_week: i16,
    slot_id: i64,
) -> Result<(), MealPlanError> {
    sqlx::query(
        "WITH ordered AS (
            SELECT id, ROW_NUMBER() OVER (ORDER BY position, id) - 1 AS new_pos
            FROM meal_plan_entries
            WHERE owner_id = $1 AND week_start = $2 AND day_of_week = $3 AND slot_id = $4
        )
        UPDATE meal_plan_entries e
        SET position = ordered.new_pos::integer, updated_at = NOW()
        FROM ordered
        WHERE e.id = ordered.id AND e.position <> ordered.new_pos::integer",
    )
    .bind(owner)
    .bind(week_start)
    .bind(day_of_week)
    .bind(slot_id)
    .execute(tx)
    .await?;
    Ok(())
}

/// Resolve an accessible recipe + version snapshot (latest if `version_number` is `None`).
async fn resolve_recipe_version(
    conn: &mut PgConnection,
    owner: Uuid,
    recipe_id: Uuid,
    version_number: Option<i32>,
) -> Result<(i32, RecipeSnapshot), MealPlanError> {
    let accessible: bool = sqlx::query_scalar(
        "SELECT EXISTS(
            SELECT 1 FROM recipes
            WHERE id = $1 AND (user_id = $2 OR visibility IN ('public', 'unlisted'))
        )",
    )
    .bind(recipe_id)
    .bind(owner)
    .fetch_one(&mut *conn)
    .await?;
    if !accessible {
        return Err(MealPlanError::Invalid(
            "Recipe not accessible. Choose another recipe.".into(),
        ));
    }

    let row = match version_number {
        Some(v) => {
            sqlx::query(
                "SELECT version_number, snapshot
                 FROM recipe_versions
                 WHERE recipe_id = $1 AND version_number = $2",
            )
            .bind(recipe_id)
            .bind(v)
            .fetch_optional(&mut *conn)
            .await?
        }
        None => {
            sqlx::query(
                "SELECT version_number, snapshot
                 FROM recipe_versions
                 WHERE recipe_id = $1
                 ORDER BY version_number DESC
                 LIMIT 1",
            )
            .bind(recipe_id)
            .fetch_optional(&mut *conn)
            .await?
        }
    }
    .ok_or_else(|| MealPlanError::Invalid("That recipe version is not available.".into()))?;

    let resolved_version: i32 = row.try_get("version_number")?;
    let snapshot_json: serde_json::Value = row.try_get("snapshot")?;
    let snapshot: RecipeSnapshot = serde_json::from_value(snapshot_json)
        .map_err(|_| MealPlanError::Invalid("Saved recipe version could not be read.".into()))?;
    Ok((resolved_version, snapshot))
}

/// Batch-resolve live accessibility and latest version numbers for a slice of entries.
async fn resolve_availability_map(
    conn: &mut PgConnection,
    owner: Uuid,
    entries: &[(Uuid, i32)],
) -> Result<HashMap<(Uuid, i32), EntryAvailability>, MealPlanError> {
    if entries.is_empty() {
        return Ok(HashMap::new());
    }
    let unique_recipes: Vec<Uuid> = entries
        .iter()
        .map(|(r, _)| *r)
        .collect::<HashSet<_>>()
        .into_iter()
        .collect();

    let rows = sqlx::query(
        "SELECT r.id AS recipe_id,
                v.version_number,
                MAX(v.version_number) OVER (PARTITION BY r.id) AS latest_version
         FROM recipes r
         JOIN recipe_versions v ON v.recipe_id = r.id
         WHERE r.id = ANY($1)
           AND (r.user_id = $2 OR r.visibility IN ('public', 'unlisted'))",
    )
    .bind(&unique_recipes)
    .bind(owner)
    .fetch_all(conn)
    .await?;

    let mut available: HashMap<(Uuid, i32), EntryAvailability> = HashMap::new();
    for row in rows {
        let recipe_id: Uuid = row.try_get("recipe_id")?;
        let version_number: i32 = row.try_get("version_number")?;
        let latest_version_number: i32 = row.try_get("latest_version")?;
        available.insert(
            (recipe_id, version_number),
            EntryAvailability::Available {
                latest_version_number,
            },
        );
    }
    Ok(available)
}

async fn load_entries_for_weeks(
    tx: &mut PgConnection,
    owner: Uuid,
    first_week: NaiveDate,
    last_week: NaiveDate,
    date_bounds: Option<(NaiveDate, NaiveDate)>,
) -> Result<(Vec<i64>, Vec<MealPlanEntry>), MealPlanError> {
    let entry_rows = sqlx::query(
        "SELECT e.id, e.week_start, e.day_of_week, e.slot_id, e.position,
                e.recipe_id, e.version_number, e.recipe_title,
                e.base_servings, e.target_servings, e.batch_count
         FROM meal_plan_entries e
         JOIN meal_plan_slots s ON s.id = e.slot_id AND s.owner_id = e.owner_id
         WHERE e.owner_id = $1 AND e.week_start >= $2 AND e.week_start <= $3
         ORDER BY e.week_start, e.day_of_week, (s.archived_at IS NOT NULL), s.position, s.id, e.position, e.id",
    )
    .bind(owner)
    .bind(first_week)
    .bind(last_week)
    .fetch_all(&mut *tx)
    .await?;

    let filtered_rows: Vec<_> = match date_bounds {
        Some((start, end)) => {
            let mut kept = Vec::with_capacity(entry_rows.len());
            for row in entry_rows {
                let ws: NaiveDate = row.try_get("week_start")?;
                let dow: i16 = row.try_get("day_of_week")?;
                let d = entry_date(ws, dow as u8);
                if d >= start && d <= end {
                    kept.push(row);
                }
            }
            kept
        }
        None => entry_rows,
    };

    let mut pairs: Vec<(Uuid, i32)> = Vec::with_capacity(filtered_rows.len());
    let mut referenced_slots: Vec<i64> = Vec::with_capacity(filtered_rows.len());
    for row in &filtered_rows {
        pairs.push((row.try_get("recipe_id")?, row.try_get("version_number")?));
        referenced_slots.push(row.try_get("slot_id")?);
    }
    let availability = resolve_availability_map(&mut *tx, owner, &pairs).await?;

    let entries: Vec<MealPlanEntry> = filtered_rows
        .into_iter()
        .map(|r| {
            let recipe_id: Uuid = r.try_get("recipe_id")?;
            let version_number: i32 = r.try_get("version_number")?;
            let day: i16 = r.try_get("day_of_week")?;
            Ok(MealPlanEntry {
                id: r.try_get("id")?,
                week_start: r.try_get("week_start")?,
                day_of_week: day as u8,
                slot_id: r.try_get("slot_id")?,
                position: r.try_get("position")?,
                recipe_id,
                version_number,
                recipe_title: r.try_get("recipe_title")?,
                base_servings: r.try_get("base_servings")?,
                target_servings: r.try_get("target_servings")?,
                batch_count: r.try_get("batch_count")?,
                availability: availability
                    .get(&(recipe_id, version_number))
                    .cloned()
                    .unwrap_or(EntryAvailability::Unavailable),
            })
        })
        .collect::<Result<_, sqlx::Error>>()?;

    Ok((referenced_slots, entries))
}

async fn load_entries_and_slots_for_weeks(
    tx: &mut PgConnection,
    owner: Uuid,
    first_week: NaiveDate,
    last_week: NaiveDate,
) -> Result<(Vec<MealSlot>, Vec<MealPlanEntry>), MealPlanError> {
    let (referenced_slots, entries) =
        load_entries_for_weeks(&mut *tx, owner, first_week, last_week, None).await?;
    let slots = sqlx::query_as::<_, MealSlot>(
        "SELECT id, name, position, archived_at IS NOT NULL AS archived
         FROM meal_plan_slots
         WHERE owner_id = $1 AND (archived_at IS NULL OR id = ANY($2))
         ORDER BY (archived_at IS NOT NULL), position, id",
    )
    .bind(owner)
    .bind(&referenced_slots)
    .fetch_all(&mut *tx)
    .await?;
    Ok((slots, entries))
}

pub async fn load_week(
    pool: &PgPool,
    owner: Uuid,
    raw_week: NaiveDate,
) -> Result<WeekPlan, MealPlanError> {
    let week_start = week_start_for(raw_week);
    let mut tx = pool.begin().await?;
    ensure_default_slots_lazy(&mut tx, owner).await?;
    let (slots, entries) =
        load_entries_and_slots_for_weeks(&mut tx, owner, week_start, week_start).await?;
    tx.commit().await?;
    Ok(WeekPlan {
        week_start,
        slots,
        entries,
    })
}

pub async fn load_month(
    pool: &PgPool,
    owner: Uuid,
    year: i32,
    month: u32,
) -> Result<MonthPlan, MealPlanError> {
    let Some((grid_start, grid_end)) = month_grid_bounds(year, month) else {
        return Err(MealPlanError::Invalid(
            "Choose a valid calendar month.".into(),
        ));
    };
    let mut tx = pool.begin().await?;
    ensure_default_slots_lazy(&mut tx, owner).await?;
    let last_week = week_start_for(grid_end);
    let (slots, entries) =
        load_entries_and_slots_for_weeks(&mut tx, owner, grid_start, last_week).await?;
    tx.commit().await?;
    Ok(MonthPlan {
        year,
        month,
        grid_start,
        grid_end,
        slots,
        entries,
    })
}

pub async fn load_date_range_entries(
    pool: &PgPool,
    owner: Uuid,
    start: NaiveDate,
    end: NaiveDate,
) -> Result<Vec<MealPlanEntry>, MealPlanError> {
    validate_grocery_date_range(start, end).map_err(MealPlanError::Invalid)?;
    let mut conn = pool.acquire().await?;
    let first_week = week_start_for(start);
    let last_week = week_start_for(end);
    let (_, entries) =
        load_entries_for_weeks(&mut conn, owner, first_week, last_week, Some((start, end))).await?;
    Ok(entries)
}

pub async fn load_calendar_overview(
    pool: &PgPool,
    owner: Uuid,
    start: NaiveDate,
    end: NaiveDate,
) -> Result<CalendarRangeOverview, MealPlanError> {
    validate_calendar_date(start).map_err(MealPlanError::Invalid)?;
    validate_calendar_date(end).map_err(MealPlanError::Invalid)?;
    if end < start {
        return Err(MealPlanError::Invalid(
            "End date must be on or after start date.".into(),
        ));
    }
    if (end - start).num_days() > 370 {
        return Err(MealPlanError::Invalid(
            "Calendar overview supports up to one year at a time.".into(),
        ));
    }
    let first_week = week_start_for(start);
    let last_week = week_start_for(end);
    let rows = sqlx::query(
        "SELECT e.week_start,
                e.day_of_week,
                COUNT(*)::INT AS meal_count,
                (ARRAY_AGG(e.recipe_title ORDER BY (s.archived_at IS NOT NULL), s.position, s.id, e.position, e.id))[1:3] AS sample_titles
         FROM meal_plan_entries e
         JOIN meal_plan_slots s ON s.id = e.slot_id AND s.owner_id = e.owner_id
         WHERE e.owner_id = $1 AND e.week_start >= $2 AND e.week_start <= $3
         GROUP BY e.week_start, e.day_of_week
         ORDER BY e.week_start, e.day_of_week",
    )
    .bind(owner)
    .bind(first_week)
    .bind(last_week)
    .fetch_all(pool)
    .await?;

    let mut days = Vec::with_capacity(rows.len());
    let mut total_meals = 0_u32;
    for row in rows {
        let ws: NaiveDate = row.try_get("week_start")?;
        let dow: i16 = row.try_get("day_of_week")?;
        let date = entry_date(ws, dow as u8);
        if date < start || date > end {
            continue;
        }
        let count: i32 = row.try_get("meal_count")?;
        let count_u16 = u16::try_from(count.max(0)).unwrap_or(u16::MAX);
        total_meals = total_meals.saturating_add(u32::from(count_u16));
        let sample_titles: Vec<String> = row.try_get("sample_titles")?;
        days.push(CalendarDaySummary {
            date,
            meal_count: count_u16,
            sample_titles,
        });
    }

    Ok(CalendarRangeOverview {
        start,
        end,
        days,
        total_meals,
    })
}

pub async fn save_slots(
    pool: &PgPool,
    owner: Uuid,
    request: SaveSlotsRequest,
) -> Result<Vec<MealSlot>, MealPlanError> {
    request.validate().map_err(MealPlanError::Invalid)?;
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;
    ensure_default_slots_tx(&mut tx, owner).await?;

    let existing = fetch_active_slots_tx(&mut tx, owner).await?;
    let existing_map: HashMap<i64, MealSlot> = existing.into_iter().map(|s| (s.id, s)).collect();

    let mut kept_ids = HashSet::new();
    for draft in &request.slots {
        if let Some(id) = draft.id {
            if !existing_map.contains_key(&id) {
                return Err(MealPlanError::Invalid("Unknown meal slot.".into()));
            }
            if !kept_ids.insert(id) {
                return Err(MealPlanError::Invalid("Duplicate meal slot ID.".into()));
            }
        }
    }

    let removed_ids: Vec<i64> = existing_map
        .keys()
        .copied()
        .filter(|id| !kept_ids.contains(id))
        .collect();

    let reassign_map: HashMap<i64, i64> = request.reassign_removed.into_iter().collect();

    // Handle removed slots first so freed names can be reused cleanly.
    for removed_id in removed_ids {
        if let Some(&target_id) = reassign_map.get(&removed_id) {
            if !kept_ids.contains(&target_id) {
                return Err(MealPlanError::Invalid(
                    "Choose an active slot to receive moved meals.".into(),
                ));
            }
            let affected: Vec<(NaiveDate, i16)> = sqlx::query(
                "SELECT DISTINCT week_start, day_of_week
                 FROM meal_plan_entries
                 WHERE owner_id = $1 AND slot_id = $2",
            )
            .bind(owner)
            .bind(removed_id)
            .fetch_all(&mut *tx)
            .await?
            .into_iter()
            .map(|r| Ok((r.try_get("week_start")?, r.try_get("day_of_week")?)))
            .collect::<Result<_, sqlx::Error>>()?;

            for (week, day) in affected {
                let offset = next_slot_position(&mut tx, owner, week, day, target_id).await?;

                sqlx::query(
                    "UPDATE meal_plan_entries
                     SET slot_id = $1, position = position + $2, updated_at = NOW()
                     WHERE owner_id = $3 AND week_start = $4 AND day_of_week = $5 AND slot_id = $6",
                )
                .bind(target_id)
                .bind(offset)
                .bind(owner)
                .bind(week)
                .bind(day)
                .bind(removed_id)
                .execute(&mut *tx)
                .await?;

                compact_slot_positions(&mut tx, owner, week, day, target_id).await?;
            }
        }

        let has_entries: bool = sqlx::query_scalar(
            "SELECT EXISTS(
                SELECT 1 FROM meal_plan_entries WHERE owner_id = $1 AND slot_id = $2
            )",
        )
        .bind(owner)
        .bind(removed_id)
        .fetch_one(&mut *tx)
        .await?;

        if has_entries {
            sqlx::query(
                "UPDATE meal_plan_slots
                 SET archived_at = NOW(), updated_at = NOW()
                 WHERE id = $1 AND owner_id = $2",
            )
            .bind(removed_id)
            .bind(owner)
            .execute(&mut *tx)
            .await?;
        } else {
            sqlx::query("DELETE FROM meal_plan_slots WHERE id = $1 AND owner_id = $2")
                .bind(removed_id)
                .bind(owner)
                .execute(&mut *tx)
                .await?;
        }
    }

    // Two-phase rename for kept slots so swapping names (e.g. Lunch <-> Dinner) never collides
    // on idx_meal_plan_slots_owner_active_name.
    for draft in &request.slots {
        if let Some(id) = draft.id {
            let trimmed = draft.name.trim();
            if existing_map[&id].name != trimmed {
                let tmp = format!("__t_{}_{}", id, &Uuid::new_v4().simple().to_string()[..12]);
                sqlx::query(
                    "UPDATE meal_plan_slots SET name = $1, updated_at = NOW()
                     WHERE id = $2 AND owner_id = $3",
                )
                .bind(tmp)
                .bind(id)
                .bind(owner)
                .execute(&mut *tx)
                .await?;
            }
        }
    }

    for (pos, draft) in request.slots.iter().enumerate() {
        let trimmed = draft.name.trim();
        let pos = pos as i16;
        if let Some(id) = draft.id {
            sqlx::query(
                "UPDATE meal_plan_slots
                 SET name = $1, position = $2, updated_at = NOW()
                 WHERE id = $3 AND owner_id = $4",
            )
            .bind(trimmed)
            .bind(pos)
            .bind(id)
            .bind(owner)
            .execute(&mut *tx)
            .await?;
        } else {
            sqlx::query(
                "INSERT INTO meal_plan_slots (owner_id, name, position)
                 VALUES ($1, $2, $3)",
            )
            .bind(owner)
            .bind(trimmed)
            .bind(pos)
            .execute(&mut *tx)
            .await?;
        }
    }

    let slots = fetch_active_slots_tx(&mut tx, owner).await?;
    tx.commit().await?;
    Ok(slots)
}

async fn check_week_quota(
    tx: &mut PgConnection,
    owner: Uuid,
    week_start: NaiveDate,
    adding: usize,
) -> Result<(), MealPlanError> {
    let week_count: i64 = sqlx::query_scalar(
        "SELECT COUNT(*) FROM meal_plan_entries WHERE owner_id = $1 AND week_start = $2",
    )
    .bind(owner)
    .bind(week_start)
    .fetch_one(tx)
    .await?;
    if week_count as usize + adding > MAX_ENTRIES_PER_WEEK {
        return Err(MealPlanError::Limit(format!(
            "A week can hold up to {MAX_ENTRIES_PER_WEEK} planned meals."
        )));
    }
    Ok(())
}

async fn check_entry_quotas(
    tx: &mut PgConnection,
    owner: Uuid,
    week_start: NaiveDate,
    adding: usize,
) -> Result<(), MealPlanError> {
    check_week_quota(&mut *tx, owner, week_start, adding).await?;
    let total_count: i64 =
        sqlx::query_scalar("SELECT COUNT(*) FROM meal_plan_entries WHERE owner_id = $1")
            .bind(owner)
            .fetch_one(&mut *tx)
            .await?;
    if total_count as usize + adding > MAX_ENTRIES_PER_OWNER {
        return Err(MealPlanError::Limit(format!(
            "Meal plan limit reached ({MAX_ENTRIES_PER_OWNER} saved meals)."
        )));
    }
    Ok(())
}

async fn verify_active_slot(
    tx: &mut PgConnection,
    owner: Uuid,
    slot_id: i64,
) -> Result<(), MealPlanError> {
    let exists: bool = sqlx::query_scalar(
        "SELECT EXISTS(
            SELECT 1 FROM meal_plan_slots
            WHERE id = $1 AND owner_id = $2 AND archived_at IS NULL
        )",
    )
    .bind(slot_id)
    .bind(owner)
    .fetch_one(tx)
    .await?;
    if !exists {
        return Err(MealPlanError::Invalid("Choose an active meal slot.".into()));
    }
    Ok(())
}

pub async fn add_entry(
    pool: &PgPool,
    owner: Uuid,
    request: AddEntryRequest,
) -> Result<MealPlanEntry, MealPlanError> {
    request.validate().map_err(MealPlanError::Invalid)?;
    let week_start = week_start_for(request.week_start);
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;
    ensure_default_slots_tx(&mut tx, owner).await?;
    verify_active_slot(&mut tx, owner, request.slot_id).await?;
    check_entry_quotas(&mut tx, owner, week_start, 1).await?;

    let (version_number, snapshot) =
        resolve_recipe_version(&mut tx, owner, request.recipe_id, request.version_number).await?;
    let title = snapshot.title.trim();
    if title.is_empty() {
        return Err(MealPlanError::Invalid("Recipe title is empty.".into()));
    }
    let base_servings = snapshot.servings.filter(|s| (1..=MAX_SERVINGS).contains(s));
    let (target_servings, batch_count) = match base_servings {
        Some(base) => (
            Some(
                request
                    .target_servings
                    .unwrap_or(base)
                    .clamp(1, MAX_SERVINGS),
            ),
            1_i16,
        ),
        None => (
            None,
            request.batch_count.unwrap_or(1).clamp(1, MAX_BATCH_COUNT),
        ),
    };

    let day = i16::from(request.day_of_week);
    let position = next_slot_position(&mut tx, owner, week_start, day, request.slot_id).await?;
    let id = insert_entry_tx(
        &mut tx,
        NewEntryRow {
            owner,
            week_start,
            day_of_week: day,
            slot_id: request.slot_id,
            position,
            recipe_id: request.recipe_id,
            version_number,
            recipe_title: title,
            base_servings,
            target_servings,
            batch_count,
        },
    )
    .await?;

    let availability =
        resolve_availability_map(&mut tx, owner, &[(request.recipe_id, version_number)])
            .await?
            .remove(&(request.recipe_id, version_number))
            .unwrap_or(EntryAvailability::Available {
                latest_version_number: version_number,
            });

    tx.commit().await?;
    Ok(MealPlanEntry {
        id,
        week_start,
        day_of_week: request.day_of_week,
        slot_id: request.slot_id,
        position,
        recipe_id: request.recipe_id,
        version_number,
        recipe_title: title.to_string(),
        base_servings,
        target_servings,
        batch_count,
        availability,
    })
}

pub async fn update_entry(
    pool: &PgPool,
    owner: Uuid,
    request: UpdateEntryRequest,
) -> Result<(), MealPlanError> {
    request.validate().map_err(MealPlanError::Invalid)?;
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;

    let row = sqlx::query(
        "SELECT week_start, day_of_week, slot_id, position, base_servings, target_servings, batch_count
         FROM meal_plan_entries
         WHERE id = $1 AND owner_id = $2
         FOR UPDATE",
    )
    .bind(request.entry_id)
    .bind(owner)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(MealPlanError::Missing)?;

    let old_week: NaiveDate = row.try_get("week_start")?;
    let old_day: i16 = row.try_get("day_of_week")?;
    let old_slot: i64 = row.try_get("slot_id")?;
    let old_pos: i32 = row.try_get("position")?;
    let base_servings: Option<i32> = row.try_get("base_servings")?;
    let cur_target: Option<i32> = row.try_get("target_servings")?;
    let cur_batch: i16 = row.try_get("batch_count")?;

    let new_week = request.week_start.map(week_start_for).unwrap_or(old_week);
    let new_day = request.day_of_week.map(i16::from).unwrap_or(old_day);
    let new_slot = request.slot_id.unwrap_or(old_slot);
    if new_slot != old_slot || new_week != old_week || new_day != old_day {
        verify_active_slot(&mut tx, owner, new_slot).await?;
    }
    if new_week != old_week {
        check_week_quota(&mut tx, owner, new_week, 1).await?;
    }

    let (new_target, new_batch) = match base_servings {
        Some(_) => {
            if request.batch_count.is_some() {
                return Err(MealPlanError::Invalid(
                    "Adjust servings instead of batch count for this recipe.".into(),
                ));
            }
            (request.target_servings.or(cur_target), 1_i16)
        }
        None => {
            if request.target_servings.is_some() {
                return Err(MealPlanError::Invalid(
                    "This recipe has no base servings; adjust its batch count instead.".into(),
                ));
            }
            (None, request.batch_count.unwrap_or(cur_batch))
        }
    };

    let moving_bucket = new_week != old_week || new_day != old_day || new_slot != old_slot;
    let reordering = moving_bucket || request.position.is_some();

    if !reordering {
        sqlx::query(
            "UPDATE meal_plan_entries
             SET target_servings = $1, batch_count = $2, updated_at = NOW()
             WHERE id = $3 AND owner_id = $4",
        )
        .bind(new_target)
        .bind(new_batch)
        .bind(request.entry_id)
        .bind(owner)
        .execute(&mut *tx)
        .await?;
    } else {
        // Collect sibling IDs in destination bucket (excluding self) to insert at exact target index.
        let mut dest_ids: Vec<i64> = sqlx::query_scalar(
            "SELECT id FROM meal_plan_entries
             WHERE owner_id = $1 AND week_start = $2 AND day_of_week = $3
               AND slot_id = $4 AND id <> $5
             ORDER BY position, id",
        )
        .bind(owner)
        .bind(new_week)
        .bind(new_day)
        .bind(new_slot)
        .bind(request.entry_id)
        .fetch_all(&mut *tx)
        .await?;

        let target_idx = match request.position {
            Some(p) => (p as usize).min(dest_ids.len()),
            None if moving_bucket => dest_ids.len(),
            None => (old_pos as usize).min(dest_ids.len()),
        };
        dest_ids.insert(target_idx, request.entry_id);

        sqlx::query(
            "UPDATE meal_plan_entries
             SET week_start = $1, day_of_week = $2, slot_id = $3,
                 target_servings = $4, batch_count = $5, updated_at = NOW()
             WHERE id = $6 AND owner_id = $7",
        )
        .bind(new_week)
        .bind(new_day)
        .bind(new_slot)
        .bind(new_target)
        .bind(new_batch)
        .bind(request.entry_id)
        .bind(owner)
        .execute(&mut *tx)
        .await?;

        for (idx, id) in dest_ids.into_iter().enumerate() {
            sqlx::query(
                "UPDATE meal_plan_entries SET position = $1, updated_at = NOW()
                 WHERE id = $2 AND owner_id = $3",
            )
            .bind(idx as i32)
            .bind(id)
            .bind(owner)
            .execute(&mut *tx)
            .await?;
        }

        if moving_bucket {
            compact_slot_positions(&mut tx, owner, old_week, old_day, old_slot).await?;
        }
    }

    tx.commit().await?;
    Ok(())
}

pub async fn duplicate_entry(
    pool: &PgPool,
    owner: Uuid,
    request: DuplicateEntryRequest,
) -> Result<MealPlanEntry, MealPlanError> {
    request.validate().map_err(MealPlanError::Invalid)?;
    let week_start = week_start_for(request.week_start);
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;
    verify_active_slot(&mut tx, owner, request.slot_id).await?;
    check_entry_quotas(&mut tx, owner, week_start, 1).await?;

    let row = sqlx::query(
        "SELECT recipe_id, version_number, recipe_title, base_servings, target_servings, batch_count
         FROM meal_plan_entries
         WHERE id = $1 AND owner_id = $2",
    )
    .bind(request.entry_id)
    .bind(owner)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(MealPlanError::Missing)?;

    let recipe_id: Uuid = row.try_get("recipe_id")?;
    let version_number: i32 = row.try_get("version_number")?;
    let recipe_title: String = row.try_get("recipe_title")?;
    let base_servings: Option<i32> = row.try_get("base_servings")?;
    let target_servings: Option<i32> = row.try_get("target_servings")?;
    let batch_count: i16 = row.try_get("batch_count")?;

    let availability = resolve_availability_map(&mut tx, owner, &[(recipe_id, version_number)])
        .await?
        .remove(&(recipe_id, version_number))
        .unwrap_or(EntryAvailability::Unavailable);
    if !matches!(availability, EntryAvailability::Available { .. }) {
        return Err(MealPlanError::Invalid(
            "Unavailable recipes cannot be duplicated.".into(),
        ));
    }

    let day = i16::from(request.day_of_week);
    let position = next_slot_position(&mut tx, owner, week_start, day, request.slot_id).await?;
    let id = insert_entry_tx(
        &mut tx,
        NewEntryRow {
            owner,
            week_start,
            day_of_week: day,
            slot_id: request.slot_id,
            position,
            recipe_id,
            version_number,
            recipe_title: &recipe_title,
            base_servings,
            target_servings,
            batch_count,
        },
    )
    .await?;

    tx.commit().await?;
    Ok(MealPlanEntry {
        id,
        week_start,
        day_of_week: request.day_of_week,
        slot_id: request.slot_id,
        position,
        recipe_id,
        version_number,
        recipe_title,
        base_servings,
        target_servings,
        batch_count,
        availability,
    })
}

pub async fn update_entry_version(
    pool: &PgPool,
    owner: Uuid,
    entry_id: i64,
) -> Result<(), MealPlanError> {
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;

    let row = sqlx::query(
        "SELECT recipe_id, target_servings, batch_count
         FROM meal_plan_entries
         WHERE id = $1 AND owner_id = $2
         FOR UPDATE",
    )
    .bind(entry_id)
    .bind(owner)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(MealPlanError::Missing)?;

    let recipe_id: Uuid = row.try_get("recipe_id")?;
    let cur_target: Option<i32> = row.try_get("target_servings")?;
    let cur_batch: i16 = row.try_get("batch_count")?;

    let (latest_version, snapshot) =
        resolve_recipe_version(&mut tx, owner, recipe_id, None).await?;
    let title = snapshot.title.trim();
    if title.is_empty() {
        return Err(MealPlanError::Invalid("Recipe title is empty.".into()));
    }
    let new_base = snapshot.servings.filter(|s| (1..=MAX_SERVINGS).contains(s));
    let (new_target, new_batch) = match new_base {
        Some(base) => (
            Some(cur_target.unwrap_or(base).clamp(1, MAX_SERVINGS)),
            1_i16,
        ),
        None => (None, cur_batch.clamp(1, MAX_BATCH_COUNT)),
    };

    sqlx::query(
        "UPDATE meal_plan_entries
         SET version_number = $1, recipe_title = $2, base_servings = $3,
             target_servings = $4, batch_count = $5, updated_at = NOW()
         WHERE id = $6 AND owner_id = $7",
    )
    .bind(latest_version)
    .bind(title)
    .bind(new_base)
    .bind(new_target)
    .bind(new_batch)
    .bind(entry_id)
    .bind(owner)
    .execute(&mut *tx)
    .await?;

    tx.commit().await?;
    Ok(())
}

pub async fn copy_week(
    pool: &PgPool,
    owner: Uuid,
    request: CopyWeekRequest,
) -> Result<CopyWeekResult, MealPlanError> {
    let source_week = week_start_for(request.source_week_start);
    let target_week = week_start_for(request.target_week_start);
    if source_week == target_week {
        return Err(MealPlanError::Invalid(
            "Choose a different week to copy from.".into(),
        ));
    }

    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;
    ensure_default_slots_tx(&mut tx, owner).await?;

    let active_slots = fetch_active_slots_tx(&mut tx, owner).await?;
    let first_active_slot = active_slots
        .first()
        .map(|s| s.id)
        .ok_or_else(|| MealPlanError::Invalid("No active meal slots available.".into()))?;
    let active_slot_ids: HashSet<i64> = active_slots.iter().map(|s| s.id).collect();

    let rows = sqlx::query(
        "SELECT day_of_week, slot_id, recipe_id, version_number, recipe_title,
                base_servings, target_servings, batch_count
         FROM meal_plan_entries
         WHERE owner_id = $1 AND week_start = $2
         ORDER BY day_of_week, slot_id, position, id",
    )
    .bind(owner)
    .bind(source_week)
    .fetch_all(&mut *tx)
    .await?;

    let pairs: Vec<(Uuid, i32)> = rows
        .iter()
        .map(|r| Ok((r.try_get("recipe_id")?, r.try_get("version_number")?)))
        .collect::<Result<_, sqlx::Error>>()?;
    let availability = resolve_availability_map(&mut tx, owner, &pairs).await?;

    let mut to_copy = Vec::new();
    let mut skipped_unavailable = 0usize;
    for row in rows {
        let recipe_id: Uuid = row.try_get("recipe_id")?;
        let version_number: i32 = row.try_get("version_number")?;
        if !matches!(
            availability.get(&(recipe_id, version_number)),
            Some(EntryAvailability::Available { .. })
        ) {
            skipped_unavailable += 1;
            continue;
        }
        let day: i16 = row.try_get("day_of_week")?;
        let raw_slot: i64 = row.try_get("slot_id")?;
        let dest_slot = if active_slot_ids.contains(&raw_slot) {
            raw_slot
        } else {
            first_active_slot
        };
        to_copy.push((
            day,
            dest_slot,
            recipe_id,
            version_number,
            row.try_get::<String, _>("recipe_title")?,
            row.try_get::<Option<i32>, _>("base_servings")?,
            row.try_get::<Option<i32>, _>("target_servings")?,
            row.try_get::<i16, _>("batch_count")?,
        ));
    }

    if !to_copy.is_empty() {
        check_entry_quotas(&mut tx, owner, target_week, to_copy.len()).await?;
        let mut next_pos: HashMap<(i16, i64), i32> = HashMap::new();
        for (day, dest_slot, recipe_id, version_number, title, base, target, batch) in &to_copy {
            let pos = match next_pos.get(&(*day, *dest_slot)) {
                Some(&p) => p,
                None => next_slot_position(&mut tx, owner, target_week, *day, *dest_slot).await?,
            };
            insert_entry_tx(
                &mut tx,
                NewEntryRow {
                    owner,
                    week_start: target_week,
                    day_of_week: *day,
                    slot_id: *dest_slot,
                    position: pos,
                    recipe_id: *recipe_id,
                    version_number: *version_number,
                    recipe_title: title,
                    base_servings: *base,
                    target_servings: *target,
                    batch_count: *batch,
                },
            )
            .await?;
            next_pos.insert((*day, *dest_slot), pos + 1);
        }
    }

    tx.commit().await?;
    Ok(CopyWeekResult {
        copied: to_copy.len(),
        skipped_unavailable,
    })
}

pub async fn remove_entry(pool: &PgPool, owner: Uuid, entry_id: i64) -> Result<(), MealPlanError> {
    let mut tx = pool.begin().await?;
    lock_owner(&mut tx, owner).await?;

    let row = sqlx::query(
        "DELETE FROM meal_plan_entries
         WHERE id = $1 AND owner_id = $2
         RETURNING week_start, day_of_week, slot_id",
    )
    .bind(entry_id)
    .bind(owner)
    .fetch_optional(&mut *tx)
    .await?
    .ok_or(MealPlanError::Missing)?;

    let week_start: NaiveDate = row.try_get("week_start")?;
    let day_of_week: i16 = row.try_get("day_of_week")?;
    let slot_id: i64 = row.try_get("slot_id")?;
    compact_slot_positions(&mut tx, owner, week_start, day_of_week, slot_id).await?;

    tx.commit().await?;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::test_utils::{create_test_published_recipe, insert_test_user, setup_test_db};
    use crate::types::RecipeIngredient;

    fn week(y: i32, m: u32, d: u32) -> NaiveDate {
        week_start_for(NaiveDate::from_ymd_opt(y, m, d).unwrap())
    }

    #[tokio::test]
    async fn lazy_slots_custom_renames_archive_and_account_deletion_cascade() {
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await;
        let other = insert_test_user(&pool).await;
        let recipe = create_test_published_recipe(&pool, user.id, "Pasta").await;

        let plan = load_week(&pool, user.id, week(2026, 12, 21)).await.unwrap();
        assert_eq!(plan.slots.len(), 4);
        assert_eq!(plan.slots[0].name, "Breakfast");
        let breakfast_id = plan.slots[0].id;
        let lunch_id = plan.slots[1].id;
        let dinner_id = plan.slots[2].id;
        let snack_id = plan.slots[3].id;

        // Cross-owner slot injection is rejected.
        let other_plan = load_week(&pool, other.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert!(add_entry(
            &pool,
            user.id,
            AddEntryRequest {
                week_start: week(2026, 12, 21),
                day_of_week: 1,
                slot_id: other_plan.slots[0].id,
                recipe_id: recipe.id,
                version_number: None,
                target_servings: Some(4),
                batch_count: None,
            }
        )
        .await
        .is_err());

        // Add entry into Snack (fixture recipe has no base servings -> uses batch_count),
        // then swap Lunch <-> Dinner, add "Pre-workout", and remove Snack (soft-archives).
        let entry = add_entry(
            &pool,
            user.id,
            AddEntryRequest {
                week_start: week(2026, 12, 21),
                day_of_week: 2,
                slot_id: snack_id,
                recipe_id: recipe.id,
                version_number: None,
                target_servings: None,
                batch_count: Some(2),
            },
        )
        .await
        .unwrap();
        assert_eq!(entry.version_number, 1);
        assert_eq!(entry.target_servings, None);
        assert_eq!(entry.batch_count, 2);

        let updated_slots = save_slots(
            &pool,
            user.id,
            SaveSlotsRequest {
                slots: vec![
                    SlotDraft {
                        id: Some(breakfast_id),
                        name: "Breakfast".into(),
                    },
                    SlotDraft {
                        id: Some(lunch_id),
                        name: "Dinner".into(),
                    },
                    SlotDraft {
                        id: Some(dinner_id),
                        name: "Lunch".into(),
                    },
                    SlotDraft {
                        id: None,
                        name: "Pre-workout".into(),
                    },
                ],
                reassign_removed: vec![],
            },
        )
        .await
        .unwrap();
        assert_eq!(updated_slots.len(), 4);
        assert_eq!(updated_slots[1].name, "Dinner");
        assert_eq!(updated_slots[2].name, "Lunch");
        assert_eq!(updated_slots[3].name, "Pre-workout");

        // Archived Snack slot still appears in the week that has an entry in it.
        let reloaded = load_week(&pool, user.id, week(2026, 12, 21)).await.unwrap();
        assert!(reloaded
            .slots
            .iter()
            .any(|s| s.id == snack_id && s.archived));
        assert_eq!(reloaded.entries.len(), 1);

        // Copy week maps archived slot to first active slot.
        let copied = copy_week(
            &pool,
            user.id,
            CopyWeekRequest {
                source_week_start: week(2026, 12, 21),
                target_week_start: week(2026, 12, 28),
            },
        )
        .await
        .unwrap();
        assert_eq!(copied.copied, 1);
        let next_week = load_week(&pool, user.id, week(2026, 12, 28)).await.unwrap();
        assert_eq!(next_week.entries[0].slot_id, breakfast_id);

        // Deleting the user account cascades cleanly without FK violation.
        sqlx::query("DELETE FROM users WHERE id = $1")
            .bind(user.id)
            .execute(&pool)
            .await
            .unwrap();
        let remaining: i64 =
            sqlx::query_scalar("SELECT COUNT(*) FROM meal_plan_entries WHERE owner_id = $1")
                .bind(user.id)
                .fetch_one(&pool)
                .await
                .unwrap();
        assert_eq!(remaining, 0);
    }

    #[tokio::test]
    async fn version_pinning_manual_update_and_unavailable_fallback_work() {
        let (_db, pool) = setup_test_db().await;
        let author = insert_test_user(&pool).await;
        let planner = insert_test_user(&pool).await;
        let recipe = create_test_published_recipe(&pool, author.id, "Soup v1").await;
        sqlx::query("UPDATE recipes SET visibility = 'public' WHERE id = $1")
            .bind(recipe.id)
            .execute(&pool)
            .await
            .unwrap();

        let slots = list_active_slots(&pool, planner.id).await.unwrap();
        let entry = add_entry(
            &pool,
            planner.id,
            AddEntryRequest {
                week_start: week(2026, 12, 21),
                day_of_week: 1,
                slot_id: slots[2].id,
                recipe_id: recipe.id,
                version_number: None,
                target_servings: Some(4),
                batch_count: None,
            },
        )
        .await
        .unwrap();
        assert_eq!(entry.version_number, 1);

        // Publish v2 of the recipe.
        let v2_snapshot = RecipeSnapshot {
            title: "Soup v2".into(),
            description: None,
            commentary: None,
            prep_time_minutes: None,
            cook_time_minutes: None,
            servings: Some(4),
            ingredients: vec![RecipeIngredient {
                name: "Tomato".into(),
                amount: "2".into(),
                unit: "cup".into(),
                ..Default::default()
            }],
            instructions: vec![],
            equipment: vec![],
            images: vec![],
            tags: vec![],
        };
        sqlx::query(
            "INSERT INTO recipe_versions (recipe_id, version_number, snapshot)
             VALUES ($1, 2, $2)",
        )
        .bind(recipe.id)
        .bind(serde_json::to_value(&v2_snapshot).unwrap())
        .execute(&pool)
        .await
        .unwrap();

        let plan = load_week(&pool, planner.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert_eq!(plan.entries[0].version_number, 1);
        assert_eq!(plan.entries[0].newer_version(), Some(2));

        // Manual update advances to v2 and keeps target_servings = 4.
        update_entry_version(&pool, planner.id, entry.id)
            .await
            .unwrap();
        let plan = load_week(&pool, planner.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert_eq!(plan.entries[0].version_number, 2);
        assert_eq!(plan.entries[0].recipe_title, "Soup v2");
        assert_eq!(plan.entries[0].target_servings, Some(4));
        assert_eq!(plan.entries[0].newer_version(), None);

        // Author makes recipe private -> planner sees Unavailable snapshot and Copy Week skips it.
        sqlx::query("UPDATE recipes SET visibility = 'private' WHERE id = $1")
            .bind(recipe.id)
            .execute(&pool)
            .await
            .unwrap();
        let plan = load_week(&pool, planner.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert!(!plan.entries[0].is_available());
        assert_eq!(plan.entries[0].recipe_title, "Soup v2");

        let copied = copy_week(
            &pool,
            planner.id,
            CopyWeekRequest {
                source_week_start: week(2026, 12, 21),
                target_week_start: week(2026, 12, 28),
            },
        )
        .await
        .unwrap();
        assert_eq!(copied.copied, 0);
        assert_eq!(copied.skipped_unavailable, 1);
    }

    #[tokio::test]
    async fn update_duplicate_remove_reassign_and_owner_isolation_enforced() {
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let intruder = insert_test_user(&pool).await;
        let slots = list_active_slots(&pool, owner.id).await.unwrap();
        let breakfast = slots[0].id;
        let dinner = slots[2].id;

        // Scaled recipe (4 servings) and unscaled recipe (None servings).
        let scaled = create_test_published_recipe(&pool, owner.id, "Scaled Pasta").await;
        sqlx::query("UPDATE recipes SET servings = 4 WHERE id = $1")
            .bind(scaled.id)
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query(
            "UPDATE recipe_versions
                SET snapshot = jsonb_set(snapshot, '{servings}', '4'::jsonb)
              WHERE recipe_id = $1 AND version_number = 1",
        )
        .bind(scaled.id)
        .execute(&pool)
        .await
        .unwrap();
        let unscaled = create_test_published_recipe(&pool, owner.id, "Unscaled Muffins").await;

        let e1 = add_entry(
            &pool,
            owner.id,
            AddEntryRequest {
                week_start: week(2026, 12, 21),
                day_of_week: 1,
                slot_id: breakfast,
                recipe_id: scaled.id,
                version_number: None,
                target_servings: Some(4),
                batch_count: None,
            },
        )
        .await
        .unwrap();
        let e2 = add_entry(
            &pool,
            owner.id,
            AddEntryRequest {
                week_start: week(2026, 12, 21),
                day_of_week: 1,
                slot_id: breakfast,
                recipe_id: unscaled.id,
                version_number: None,
                target_servings: None,
                batch_count: Some(2),
            },
        )
        .await
        .unwrap();

        // Servings vs batch_count mode enforcement.
        assert!(matches!(
            update_entry(
                &pool,
                owner.id,
                UpdateEntryRequest {
                    entry_id: e1.id,
                    week_start: None,
                    day_of_week: None,
                    slot_id: None,
                    position: None,
                    target_servings: None,
                    batch_count: Some(2),
                },
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));
        assert!(matches!(
            update_entry(
                &pool,
                owner.id,
                UpdateEntryRequest {
                    entry_id: e2.id,
                    week_start: None,
                    day_of_week: None,
                    slot_id: None,
                    position: None,
                    target_servings: Some(4),
                    batch_count: None,
                },
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));

        // Intra-slot reorder: move e2 (pos 1) to pos 0.
        update_entry(
            &pool,
            owner.id,
            UpdateEntryRequest {
                entry_id: e2.id,
                week_start: None,
                day_of_week: None,
                slot_id: None,
                position: Some(0),
                target_servings: None,
                batch_count: Some(3),
            },
        )
        .await
        .unwrap();
        let plan = load_week(&pool, owner.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert_eq!(plan.entries[0].id, e2.id);
        assert_eq!(plan.entries[0].position, 0);
        assert_eq!(plan.entries[0].batch_count, 3);
        assert_eq!(plan.entries[1].id, e1.id);
        assert_eq!(plan.entries[1].position, 1);

        // Cross-user tampering rejected for update, duplicate, and remove.
        assert!(matches!(
            update_entry(
                &pool,
                intruder.id,
                UpdateEntryRequest {
                    entry_id: e1.id,
                    week_start: None,
                    day_of_week: Some(2),
                    slot_id: None,
                    position: None,
                    target_servings: None,
                    batch_count: None,
                },
            )
            .await,
            Err(MealPlanError::Missing)
        ));
        let intruder_slots = list_active_slots(&pool, intruder.id).await.unwrap();
        assert!(matches!(
            duplicate_entry(
                &pool,
                intruder.id,
                DuplicateEntryRequest {
                    entry_id: e1.id,
                    week_start: week(2026, 12, 21),
                    day_of_week: 1,
                    slot_id: intruder_slots[0].id,
                },
            )
            .await,
            Err(MealPlanError::Missing)
        ));
        assert!(matches!(
            remove_entry(&pool, intruder.id, e1.id).await,
            Err(MealPlanError::Missing)
        ));

        // Duplicate entry creates a copy in the same bucket; remove compacts positions.
        let dup = duplicate_entry(
            &pool,
            owner.id,
            DuplicateEntryRequest {
                entry_id: e1.id,
                week_start: week(2026, 12, 21),
                day_of_week: 1,
                slot_id: breakfast,
            },
        )
        .await
        .unwrap();
        assert_eq!(dup.recipe_id, e1.recipe_id);
        assert_eq!(dup.position, 2);
        remove_entry(&pool, owner.id, e2.id).await.unwrap();
        let plan = load_week(&pool, owner.id, week(2026, 12, 21))
            .await
            .unwrap();
        assert_eq!(plan.entries.len(), 2);
        assert_eq!(plan.entries[0].position, 0);
        assert_eq!(plan.entries[1].position, 1);

        // Archive breakfast (since it has entries) and verify moving across days/weeks into archived slot is rejected.
        save_slots(
            &pool,
            owner.id,
            SaveSlotsRequest {
                slots: vec![
                    SlotDraft {
                        id: Some(slots[1].id),
                        name: "Lunch".into(),
                    },
                    SlotDraft {
                        id: Some(dinner),
                        name: "Dinner".into(),
                    },
                ],
                reassign_removed: vec![],
            },
        )
        .await
        .unwrap();
        assert!(matches!(
            update_entry(
                &pool,
                owner.id,
                UpdateEntryRequest {
                    entry_id: e1.id,
                    week_start: None,
                    day_of_week: Some(2),
                    slot_id: None, // keeps archived breakfast slot!
                    position: None,
                    target_servings: None,
                    batch_count: None,
                },
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));

        // Moving out of archived slot into active dinner on another week succeeds.
        update_entry(
            &pool,
            owner.id,
            UpdateEntryRequest {
                entry_id: e1.id,
                week_start: Some(week(2026, 12, 28)),
                day_of_week: Some(3),
                slot_id: Some(dinner),
                position: None,
                target_servings: Some(6),
                batch_count: None,
            },
        )
        .await
        .unwrap();
        let next_week = load_week(&pool, owner.id, week(2026, 12, 28))
            .await
            .unwrap();
        assert_eq!(next_week.entries.len(), 1);
        assert_eq!(next_week.entries[0].slot_id, dinner);
        assert_eq!(next_week.entries[0].target_servings, Some(6));

        // Same-week copy is rejected.
        assert!(matches!(
            copy_week(
                &pool,
                owner.id,
                CopyWeekRequest {
                    source_week_start: week(2026, 12, 28),
                    target_week_start: week(2026, 12, 28),
                },
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));

        // reassign_removed moves entries from removed slot to target slot and hard-deletes removed slot.
        save_slots(
            &pool,
            owner.id,
            SaveSlotsRequest {
                slots: vec![SlotDraft {
                    id: Some(slots[1].id),
                    name: "Lunch".into(),
                }],
                reassign_removed: vec![(dinner, slots[1].id)],
            },
        )
        .await
        .unwrap();
        let reassigned_week = load_week(&pool, owner.id, week(2026, 12, 28))
            .await
            .unwrap();
        assert_eq!(reassigned_week.entries[0].slot_id, slots[1].id);
        let dinner_still_exists: Option<i64> =
            sqlx::query_scalar("SELECT id FROM meal_plan_slots WHERE id = $1")
                .bind(dinner)
                .fetch_optional(&pool)
                .await
                .unwrap();
        assert!(dinner_still_exists.is_none());
    }

    #[tokio::test]
    async fn month_overview_and_date_range_queries_span_weeks_and_enforce_bounds() {
        let (_db, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await;
        let slots = list_active_slots(&pool, owner.id).await.unwrap();
        let dinner = slots[2].id;
        let recipe = create_test_published_recipe(&pool, owner.id, "Calendar Curry").await;

        // Add meals in Dec 2026 (Dec 21, Dec 25) and Jan 2027 (Jan 4).
        for (ws, dow) in [
            (week(2026, 12, 21), 1),
            (week(2026, 12, 21), 5),
            (week(2027, 1, 4), 1),
        ] {
            add_entry(
                &pool,
                owner.id,
                AddEntryRequest {
                    week_start: ws,
                    day_of_week: dow,
                    slot_id: dinner,
                    recipe_id: recipe.id,
                    version_number: None,
                    target_servings: None,
                    batch_count: Some(1),
                },
            )
            .await
            .unwrap();
        }

        // Month view for Dec 2026 includes Dec 21 & Dec 25, not Jan 4.
        let dec = load_month(&pool, owner.id, 2026, 12).await.unwrap();
        assert_eq!(dec.entries.len(), 2);

        // Overview across Q4 2026 + Jan 2027 (Oct 1, 2026 .. Jan 31, 2027) aggregates all 3 days.
        let overview = load_calendar_overview(
            &pool,
            owner.id,
            NaiveDate::from_ymd_opt(2026, 10, 1).unwrap(),
            NaiveDate::from_ymd_opt(2027, 1, 31).unwrap(),
        )
        .await
        .unwrap();
        assert_eq!(overview.total_meals, 3);
        assert_eq!(overview.days.len(), 3);
        assert_eq!(overview.days[0].sample_titles, vec!["Calendar Curry"]);

        // Date range query across year boundary filters exact dates and rejects >90 days.
        let range = load_date_range_entries(
            &pool,
            owner.id,
            NaiveDate::from_ymd_opt(2026, 12, 24).unwrap(),
            NaiveDate::from_ymd_opt(2027, 1, 5).unwrap(),
        )
        .await
        .unwrap();
        assert_eq!(range.len(), 2); // Dec 25 and Jan 4

        assert!(matches!(
            load_date_range_entries(
                &pool,
                owner.id,
                NaiveDate::from_ymd_opt(2026, 1, 1).unwrap(),
                NaiveDate::from_ymd_opt(2026, 6, 1).unwrap(),
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));

        // Overview sample_titles is capped at 3 even when >3 meals exist on the same day.
        for _ in 0..3 {
            add_entry(
                &pool,
                owner.id,
                AddEntryRequest {
                    week_start: week(2026, 12, 21),
                    day_of_week: 1,
                    slot_id: dinner,
                    recipe_id: recipe.id,
                    version_number: None,
                    target_servings: None,
                    batch_count: Some(1),
                },
            )
            .await
            .unwrap();
        }
        let capped = load_calendar_overview(
            &pool,
            owner.id,
            NaiveDate::from_ymd_opt(2026, 12, 21).unwrap(),
            NaiveDate::from_ymd_opt(2026, 12, 21).unwrap(),
        )
        .await
        .unwrap();
        assert_eq!(capped.total_meals, 4);
        assert_eq!(capped.days[0].meal_count, 4);
        assert_eq!(capped.days[0].sample_titles.len(), 3);

        // Overview and month bounds validation.
        assert!(matches!(
            load_calendar_overview(
                &pool,
                owner.id,
                NaiveDate::from_ymd_opt(2026, 12, 31).unwrap(),
                NaiveDate::from_ymd_opt(2026, 12, 1).unwrap(),
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));
        assert!(matches!(
            load_calendar_overview(
                &pool,
                owner.id,
                NaiveDate::from_ymd_opt(2026, 1, 1).unwrap(),
                NaiveDate::from_ymd_opt(2027, 6, 1).unwrap(),
            )
            .await,
            Err(MealPlanError::Invalid(_))
        ));
        assert!(matches!(
            load_month(&pool, owner.id, 2026, 0).await,
            Err(MealPlanError::Invalid(_))
        ));
        assert!(matches!(
            load_month(&pool, owner.id, 2026, 13).await,
            Err(MealPlanError::Invalid(_))
        ));
        assert!(matches!(
            load_month(&pool, owner.id, 1800, 1).await,
            Err(MealPlanError::Invalid(_))
        ));

        // Strict owner isolation across load_month, load_calendar_overview, and load_date_range_entries.
        let other = insert_test_user(&pool).await;
        let other_month = load_month(&pool, other.id, 2026, 12).await.unwrap();
        assert!(other_month.entries.is_empty());
        let other_overview = load_calendar_overview(
            &pool,
            other.id,
            NaiveDate::from_ymd_opt(2026, 10, 1).unwrap(),
            NaiveDate::from_ymd_opt(2027, 1, 31).unwrap(),
        )
        .await
        .unwrap();
        assert_eq!(other_overview.total_meals, 0);
        assert!(other_overview.days.is_empty());
        let other_range = load_date_range_entries(
            &pool,
            other.id,
            NaiveDate::from_ymd_opt(2026, 12, 20).unwrap(),
            NaiveDate::from_ymd_opt(2027, 1, 5).unwrap(),
        )
        .await
        .unwrap();
        assert!(other_range.is_empty());
    }
}
