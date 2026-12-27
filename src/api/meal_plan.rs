//! Session-owned meal plan server functions. Client account IDs are consistency guards only.
use crate::meal_plan::*;
use chrono::NaiveDate;
use dioxus::prelude::*;
use uuid::Uuid;

#[cfg(feature = "server")]
async fn actor(expected: Option<Uuid>, mutation: bool) -> Result<Uuid, ServerFnError> {
    let id = crate::auth::account_binding::require_form_account(expected).await?;
    crate::security::enforce_user_request_budget(
        id,
        if mutation {
            crate::security::RequestClass::Mutation
        } else {
            crate::security::RequestClass::CollectionRead
        },
    )
    .map_err(|_| ServerFnError::new("Too many meal plan requests. Wait a moment and retry."))?;
    Ok(id)
}

#[cfg(feature = "server")]
async fn budget<T>(
    future: impl std::future::Future<Output = Result<T, crate::db::meal_plan::MealPlanError>>,
) -> Result<T, ServerFnError> {
    crate::security::run_with_database_budget(crate::security::DATABASE_EXECUTION_BUDGET, future)
        .await
        .map_err(|_| {
            ServerFnError::new("This meal plan request timed out. Retry to confirm its result.")
        })?
        .map_err(|e| ServerFnError::new(e.to_string()))
}

#[server]
pub async fn get_meal_plan_week(
    expected_account_id: Option<Uuid>,
    week_start: NaiveDate,
) -> Result<WeekPlan, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    budget(crate::db::meal_plan::load_week(
        &crate::db::get_pool(),
        owner,
        week_start,
    ))
    .await
}

#[server]
pub async fn get_meal_plan_slots(
    expected_account_id: Option<Uuid>,
) -> Result<Vec<MealSlot>, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    budget(crate::db::meal_plan::list_active_slots(
        &crate::db::get_pool(),
        owner,
    ))
    .await
}

#[server]
pub async fn save_meal_plan_slots(
    expected_account_id: Option<Uuid>,
    request: SaveSlotsRequest,
) -> Result<Vec<MealSlot>, ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::save_slots(
        &crate::db::get_pool(),
        user_id,
        request,
    ))
    .await
}

#[server]
pub async fn add_meal_plan_entry(
    expected_account_id: Option<Uuid>,
    request: AddEntryRequest,
) -> Result<MealPlanEntry, ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::add_entry(
        &crate::db::get_pool(),
        user_id,
        request,
    ))
    .await
}

#[server]
pub async fn update_meal_plan_entry(
    expected_account_id: Option<Uuid>,
    request: UpdateEntryRequest,
) -> Result<(), ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::update_entry(
        &crate::db::get_pool(),
        user_id,
        request,
    ))
    .await
}

#[server]
pub async fn duplicate_meal_plan_entry(
    expected_account_id: Option<Uuid>,
    request: DuplicateEntryRequest,
) -> Result<MealPlanEntry, ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::duplicate_entry(
        &crate::db::get_pool(),
        user_id,
        request,
    ))
    .await
}

#[server]
pub async fn update_meal_plan_entry_version(
    expected_account_id: Option<Uuid>,
    entry_id: i64,
) -> Result<(), ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::update_entry_version(
        &crate::db::get_pool(),
        user_id,
        entry_id,
    ))
    .await
}

#[server]
pub async fn copy_meal_plan_week(
    expected_account_id: Option<Uuid>,
    request: CopyWeekRequest,
) -> Result<CopyWeekResult, ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::copy_week(
        &crate::db::get_pool(),
        user_id,
        request,
    ))
    .await
}

#[server]
pub async fn remove_meal_plan_entry(
    expected_account_id: Option<Uuid>,
    entry_id: i64,
) -> Result<(), ServerFnError> {
    let user_id = actor(expected_account_id, true).await?;
    budget(crate::db::meal_plan::remove_entry(
        &crate::db::get_pool(),
        user_id,
        entry_id,
    ))
    .await
}

#[cfg(feature = "server")]
async fn budget_server_fn<T>(
    future: impl std::future::Future<Output = Result<T, ServerFnError>>,
) -> Result<T, ServerFnError> {
    crate::security::run_with_database_budget(crate::security::DATABASE_EXECUTION_BUDGET, future)
        .await
        .map_err(|_| {
            ServerFnError::new("This meal plan request timed out. Retry to confirm its result.")
        })?
}

#[cfg(feature = "server")]
async fn hydrate_grocery_previews(
    pool: &sqlx::PgPool,
    owner: Uuid,
    summary: GroceryHandoffSummary,
) -> Result<GroceryHandoffPlan, ServerFnError> {
    let truncated_over_limit = summary
        .sources
        .len()
        .saturating_sub(crate::grocery::MAX_RECIPES);
    let mut conn = pool
        .acquire()
        .await
        .map_err(|_| ServerFnError::new("Could not load planned recipes."))?;
    let mut previews = Vec::new();
    let mut skipped_unavailable = summary.skipped_unavailable;

    for source in summary
        .sources
        .into_iter()
        .take(crate::grocery::MAX_RECIPES)
    {
        match crate::db::grocery::preview_source(
            &mut conn,
            owner,
            source.recipe_id,
            Some(source.version_number),
        )
        .await
        {
            Ok(mut preview) => {
                if preview.source.base_servings.is_some() {
                    preview.source.target_servings = source.target_servings;
                    preview.source.batch_count = None;
                } else {
                    preview.source.target_servings = None;
                    preview.source.batch_count = source.batch_count;
                }
                preview.source.meal_count = Some(source.meal_count);
                previews.push(preview);
            }
            Err(crate::db::grocery::GroceryError::Invalid(_))
            | Err(crate::db::grocery::GroceryError::Missing) => {
                skipped_unavailable += 1;
            }
            Err(crate::db::grocery::GroceryError::Limit) => {
                return Err(ServerFnError::new("Grocery list recipe limit reached."));
            }
            Err(crate::db::grocery::GroceryError::Database(err)) => {
                tracing::error!(
                    error = %err,
                    recipe_id = %source.recipe_id,
                    "meal plan grocery preview database error"
                );
                return Err(ServerFnError::new("Could not load planned recipes."));
            }
            Err(other) => {
                return Err(ServerFnError::new(other.to_string()));
            }
        }
    }

    Ok(GroceryHandoffPlan {
        previews,
        skipped_unavailable,
        truncated_over_limit,
    })
}

#[server]
pub async fn get_meal_plan_month(
    expected_account_id: Option<Uuid>,
    year: i32,
    month: u32,
) -> Result<MonthPlan, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    budget(crate::db::meal_plan::load_month(
        &crate::db::get_pool(),
        owner,
        year,
        month,
    ))
    .await
}

#[server]
pub async fn get_meal_plan_overview(
    expected_account_id: Option<Uuid>,
    start: NaiveDate,
    end: NaiveDate,
) -> Result<CalendarRangeOverview, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    budget(crate::db::meal_plan::load_calendar_overview(
        &crate::db::get_pool(),
        owner,
        start,
        end,
    ))
    .await
}

/// Load and aggregate a week's selected days into grocery recipe previews for the builder.
#[server]
pub async fn preview_meal_plan_for_grocery(
    expected_account_id: Option<Uuid>,
    week_start: NaiveDate,
    days: Vec<u8>,
) -> Result<GroceryHandoffPlan, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    let pool = crate::db::get_pool();
    let normalized_week = week_start_for(week_start);
    let selected_days = normalize_days_or_all(&days);

    budget_server_fn(async move {
        let plan = crate::db::meal_plan::load_week(&pool, owner, normalized_week)
            .await
            .map_err(|e| ServerFnError::new(e.to_string()))?;
        let summary = aggregate_entries_for_grocery(&plan.entries, &selected_days);
        hydrate_grocery_previews(&pool, owner, summary).await
    })
    .await
}

/// Load and aggregate an arbitrary inclusive date range (up to 90 days) into grocery previews.
#[server]
pub async fn preview_meal_plan_range_for_grocery(
    expected_account_id: Option<Uuid>,
    start: NaiveDate,
    end: NaiveDate,
) -> Result<GroceryHandoffPlan, ServerFnError> {
    let owner = actor(expected_account_id, false).await?;
    let pool = crate::db::get_pool();

    budget_server_fn(async move {
        let entries = crate::db::meal_plan::load_date_range_entries(&pool, owner, start, end)
            .await
            .map_err(|e| ServerFnError::new(e.to_string()))?;
        let summary = aggregate_entries_in_range(&entries, start, end);
        hydrate_grocery_previews(&pool, owner, summary).await
    })
    .await
}
