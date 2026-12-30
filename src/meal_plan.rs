//! Shared contracts and pure helpers for NOMS-030 weekly meal planning.
use crate::grocery::{GroceryRecipePreview, MAX_RECIPES, MAX_SERVINGS};
use chrono::{Datelike, Duration, NaiveDate};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use uuid::Uuid;

pub const MAX_ACTIVE_SLOTS: usize = 10;
pub const MAX_SLOT_NAME_CHARS: usize = 40;
#[cfg(any(feature = "server", test))]
pub const MAX_ENTRIES_PER_WEEK: usize = 56;
#[cfg(feature = "server")]
pub const MAX_ENTRIES_PER_OWNER: usize = 2_000;
pub const MAX_BATCH_COUNT: i16 = 100;
pub const MAX_GROCERY_RANGE_DAYS: i64 = 90;
pub const MAX_GROCERY_MEAL_COUNT: i32 = 500;
pub const MIN_CALENDAR_YEAR: i32 = 1900;
pub const MAX_CALENDAR_YEAR: i32 = 2200;
#[cfg(feature = "server")]
pub const DEFAULT_SLOT_NAMES: [&str; 4] = ["Breakfast", "Lunch", "Dinner", "Snack"];

pub const DAY_SHORT_NAMES: [&str; 7] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
pub const DAY_FULL_NAMES: [&str; 7] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
];
pub const MONTH_NAMES: [&str; 12] = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
pub const MONTH_SHORT_NAMES: [&str; 12] = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
pub enum CalendarView {
    #[default]
    Week,
    Month,
    Quarter,
    Year,
}

impl CalendarView {
    pub fn parse(raw: Option<&str>) -> Self {
        match raw.map(str::trim).map(str::to_ascii_lowercase).as_deref() {
            Some("month") => Self::Month,
            Some("quarter") => Self::Quarter,
            Some("year") => Self::Year,
            _ => Self::Week,
        }
    }

    pub fn as_str(self) -> &'static str {
        match self {
            Self::Week => "week",
            Self::Month => "month",
            Self::Quarter => "quarter",
            Self::Year => "year",
        }
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::Week => "Week",
            Self::Month => "Month",
            Self::Quarter => "Quarter",
            Self::Year => "Year",
        }
    }
}

/// Validate that a calendar year falls within supported planner bounds.
pub fn validate_calendar_year(year: i32) -> Result<(), String> {
    if (MIN_CALENDAR_YEAR..=MAX_CALENDAR_YEAR).contains(&year) {
        Ok(())
    } else {
        Err(format!(
            "Choose a year between {MIN_CALENDAR_YEAR} and {MAX_CALENDAR_YEAR}."
        ))
    }
}

/// Validate that a calendar date falls within supported planner bounds.
pub fn validate_calendar_date(date: NaiveDate) -> Result<(), String> {
    validate_calendar_year(date.year())
}

/// Normalize any date to its ISO week's Monday (overflow-safe for extreme dates).
pub fn week_start_for(date: NaiveDate) -> NaiveDate {
    let offset = i64::from(date.weekday().num_days_from_monday());
    date.checked_sub_signed(Duration::days(offset))
        .unwrap_or(date)
}

/// Exact calendar date for a `(week_start, day_of_week)` meal plan entry.
pub fn entry_date(week_start: NaiveDate, day_of_week: u8) -> NaiveDate {
    week_start
        .checked_add_signed(Duration::days(i64::from(day_of_week.saturating_sub(1))))
        .unwrap_or(week_start)
}

/// Parse an exact `YYYY-MM-DD` query parameter without normalizing to Monday.
pub fn parse_date_param(raw: Option<&str>) -> Option<NaiveDate> {
    let text = raw?.trim();
    if text.is_empty() {
        return None;
    }
    NaiveDate::parse_from_str(text, "%Y-%m-%d").ok()
}

/// Parse a `?week=YYYY-MM-DD` query parameter and normalize it to ISO Monday.
pub fn parse_week_param(raw: Option<&str>) -> Option<NaiveDate> {
    parse_date_param(raw).map(week_start_for)
}

/// First day of the given `(year, month)` (1..=12).
pub fn month_start(year: i32, month: u32) -> Option<NaiveDate> {
    NaiveDate::from_ymd_opt(year, month, 1)
}

/// Last day of the given `(year, month)` (1..=12).
pub fn month_end(year: i32, month: u32) -> Option<NaiveDate> {
    let (next_y, next_m) = if month == 12 {
        (year.checked_add(1)?, 1)
    } else {
        (year, month + 1)
    };
    NaiveDate::from_ymd_opt(next_y, next_m, 1)?.checked_sub_signed(Duration::days(1))
}

/// Shift a date to the first of the month `delta` months away.
pub fn shift_months(date: NaiveDate, delta: i32) -> NaiveDate {
    let total = date.year() * 12 + (date.month() as i32 - 1) + delta;
    let year = total.div_euclid(12);
    let month = (total.rem_euclid(12) + 1) as u32;
    NaiveDate::from_ymd_opt(year, month, 1).unwrap_or(date)
}

/// Inclusive Mon–Sun calendar grid bounds covering every day of `(year, month)`.
#[cfg(any(feature = "server", test))]
pub fn month_grid_bounds(year: i32, month: u32) -> Option<(NaiveDate, NaiveDate)> {
    validate_calendar_year(year).ok()?;
    let first = month_start(year, month)?;
    let last = month_end(year, month)?;
    let grid_start = week_start_for(first);
    let grid_end = week_start_for(last).checked_add_signed(Duration::days(6))?;
    Some((grid_start, grid_end))
}

/// First day of the calendar quarter containing `date` (Jan 1, Apr 1, Jul 1, or Oct 1).
pub fn quarter_start(date: NaiveDate) -> NaiveDate {
    let q_month = ((date.month() - 1) / 3) * 3 + 1;
    NaiveDate::from_ymd_opt(date.year(), q_month, 1).unwrap_or(date)
}

/// Last day of the calendar quarter containing `date`.
pub fn quarter_end(date: NaiveDate) -> NaiveDate {
    let q_start = quarter_start(date);
    month_end(q_start.year(), q_start.month() + 2).unwrap_or(date)
}

/// First day of the calendar year containing `date`.
pub fn year_start(date: NaiveDate) -> NaiveDate {
    NaiveDate::from_ymd_opt(date.year(), 1, 1).unwrap_or(date)
}

/// Last day of the calendar year containing `date`.
pub fn year_end(date: NaiveDate) -> NaiveDate {
    NaiveDate::from_ymd_opt(date.year(), 12, 31).unwrap_or(date)
}

/// Format an inclusive date range like "Dec 21 – Dec 27, 2026" or "Dec 28, 2026 – Jan 3, 2027".
pub fn format_date_range(start: NaiveDate, end: NaiveDate) -> String {
    if start == end {
        start.format("%b %-d, %Y").to_string()
    } else if start.year() == end.year() {
        format!(
            "{} – {}, {}",
            start.format("%b %-d"),
            end.format("%b %-d"),
            end.year()
        )
    } else {
        format!(
            "{} – {}",
            start.format("%b %-d, %Y"),
            end.format("%b %-d, %Y")
        )
    }
}

/// Format an ISO week range like "Dec 21 – Dec 27, 2026" or "Dec 28, 2026 – Jan 3, 2027".
pub fn format_week_range(week_start: NaiveDate) -> String {
    format_date_range(week_start, week_start + Duration::days(6))
}

/// Filter, sort, and deduplicate day-of-week values into canonical `1..=7` order.
pub fn normalize_days(days: &[u8]) -> Vec<u8> {
    let mut normalized: Vec<u8> = days
        .iter()
        .copied()
        .filter(|d| (1..=7).contains(d))
        .collect();
    normalized.sort_unstable();
    normalized.dedup();
    normalized
}

/// Filter, sort, and deduplicate day-of-week values, falling back to full week (`1..=7`) if empty.
pub fn normalize_days_or_all(days: &[u8]) -> Vec<u8> {
    let normalized = normalize_days(days);
    if normalized.is_empty() {
        (1..=7).collect()
    } else {
        normalized
    }
}

/// Encode selected day-of-week values (`1..=7`) into a canonical sorted query value.
pub fn encode_days(days: &[u8]) -> String {
    normalize_days(days)
        .into_iter()
        .map(|d| d.to_string())
        .collect::<Vec<_>>()
        .join(",")
}

/// Parse `?days=1,2,3` into sorted unique `1..=7` day numbers; defaults to full week (`1..=7`).
pub fn parse_days_param(raw: Option<&str>) -> Vec<u8> {
    let Some(text) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return (1..=7).collect();
    };
    let parsed: Vec<u8> = text
        .split(',')
        .filter_map(|part| part.trim().parse::<u8>().ok())
        .collect();
    normalize_days_or_all(&parsed)
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct MealSlot {
    pub id: i64,
    pub name: String,
    pub position: i16,
    pub archived: bool,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(tag = "status", rename_all = "snake_case")]
pub enum EntryAvailability {
    Available { latest_version_number: i32 },
    Unavailable,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct MealPlanEntry {
    pub id: i64,
    pub week_start: NaiveDate,
    pub day_of_week: u8,
    pub slot_id: i64,
    pub position: i32,
    pub recipe_id: Uuid,
    pub version_number: i32,
    pub recipe_title: String,
    pub base_servings: Option<i32>,
    pub target_servings: Option<i32>,
    pub batch_count: i16,
    pub availability: EntryAvailability,
}

impl MealPlanEntry {
    pub fn is_available(&self) -> bool {
        matches!(self.availability, EntryAvailability::Available { .. })
    }

    pub fn newer_version(&self) -> Option<i32> {
        match self.availability {
            EntryAvailability::Available {
                latest_version_number,
            } if latest_version_number > self.version_number => Some(latest_version_number),
            _ => None,
        }
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct WeekPlan {
    pub week_start: NaiveDate,
    pub slots: Vec<MealSlot>,
    pub entries: Vec<MealPlanEntry>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct SlotDraft {
    pub id: Option<i64>,
    pub name: String,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct SaveSlotsRequest {
    pub slots: Vec<SlotDraft>,
    /// Optional mapping from removed slot ID -> active slot ID to move its entries to.
    #[serde(default)]
    pub reassign_removed: Vec<(i64, i64)>,
}

impl SaveSlotsRequest {
    pub fn validate(&self) -> Result<(), String> {
        if self.slots.is_empty() {
            return Err("Keep at least one meal slot.".into());
        }
        if self.slots.len() > MAX_ACTIVE_SLOTS {
            return Err(format!(
                "Choose up to {MAX_ACTIVE_SLOTS} active meal slots."
            ));
        }
        let mut seen = std::collections::HashSet::new();
        for slot in &self.slots {
            let trimmed = slot.name.trim();
            let count = trimmed.chars().count();
            if count == 0 || count > MAX_SLOT_NAME_CHARS {
                return Err(format!(
                    "Slot names must contain 1–{MAX_SLOT_NAME_CHARS} characters."
                ));
            }
            if !seen.insert(trimmed.to_lowercase()) {
                return Err("Meal slot names must be unique.".into());
            }
        }
        Ok(())
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct AddEntryRequest {
    pub week_start: NaiveDate,
    pub day_of_week: u8,
    pub slot_id: i64,
    pub recipe_id: Uuid,
    /// `None` resolves to the recipe's latest published version server-side.
    pub version_number: Option<i32>,
    pub target_servings: Option<i32>,
    pub batch_count: Option<i16>,
}

#[cfg(any(feature = "server", test))]
impl AddEntryRequest {
    pub fn validate(&self) -> Result<(), String> {
        if !(1..=7).contains(&self.day_of_week) {
            return Err("Day of week must be between Monday and Sunday.".into());
        }
        if let Some(v) = self.version_number {
            if v <= 0 {
                return Err("Invalid recipe version.".into());
            }
        }
        if let Some(s) = self.target_servings {
            if !(1..=MAX_SERVINGS).contains(&s) {
                return Err("Invalid serving count.".into());
            }
        }
        if let Some(b) = self.batch_count {
            if !(1..=MAX_BATCH_COUNT).contains(&b) {
                return Err(format!(
                    "Batch count must be between 1 and {MAX_BATCH_COUNT}."
                ));
            }
        }
        Ok(())
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct UpdateEntryRequest {
    pub entry_id: i64,
    pub week_start: Option<NaiveDate>,
    pub day_of_week: Option<u8>,
    pub slot_id: Option<i64>,
    pub position: Option<i32>,
    pub target_servings: Option<i32>,
    pub batch_count: Option<i16>,
}

#[cfg(any(feature = "server", test))]
impl UpdateEntryRequest {
    pub fn validate(&self) -> Result<(), String> {
        if let Some(d) = self.day_of_week {
            if !(1..=7).contains(&d) {
                return Err("Day of week must be between Monday and Sunday.".into());
            }
        }
        if let Some(p) = self.position {
            if p < 0 {
                return Err("Invalid meal position.".into());
            }
        }
        if let Some(s) = self.target_servings {
            if !(1..=MAX_SERVINGS).contains(&s) {
                return Err("Invalid serving count.".into());
            }
        }
        if let Some(b) = self.batch_count {
            if !(1..=MAX_BATCH_COUNT).contains(&b) {
                return Err(format!(
                    "Batch count must be between 1 and {MAX_BATCH_COUNT}."
                ));
            }
        }
        Ok(())
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct DuplicateEntryRequest {
    pub entry_id: i64,
    pub week_start: NaiveDate,
    pub day_of_week: u8,
    pub slot_id: i64,
}

#[cfg(any(feature = "server", test))]
impl DuplicateEntryRequest {
    pub fn validate(&self) -> Result<(), String> {
        if !(1..=7).contains(&self.day_of_week) {
            return Err("Day of week must be between Monday and Sunday.".into());
        }
        Ok(())
    }
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct CopyWeekRequest {
    pub source_week_start: NaiveDate,
    pub target_week_start: NaiveDate,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct CopyWeekResult {
    pub copied: usize,
    pub skipped_unavailable: usize,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct AggregatedMealSource {
    pub recipe_id: Uuid,
    pub version_number: i32,
    pub title: String,
    pub base_servings: Option<i32>,
    pub target_servings: Option<i32>,
    pub batch_count: Option<i32>,
    pub meal_count: i32,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct GroceryHandoffSummary {
    pub sources: Vec<AggregatedMealSource>,
    pub skipped_unavailable: usize,
    pub exceeds_max_recipes: bool,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct MonthPlan {
    pub year: i32,
    pub month: u32,
    pub grid_start: NaiveDate,
    pub grid_end: NaiveDate,
    pub slots: Vec<MealSlot>,
    pub entries: Vec<MealPlanEntry>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct CalendarDaySummary {
    pub date: NaiveDate,
    pub meal_count: u16,
    pub sample_titles: Vec<String>,
}

#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub struct CalendarRangeOverview {
    pub start: NaiveDate,
    pub end: NaiveDate,
    pub days: Vec<CalendarDaySummary>,
    pub total_meals: u32,
}

/// Validate an inclusive grocery date range (`start <= end`, at most `MAX_GROCERY_RANGE_DAYS` days).
/// Returns the inclusive day count on success.
pub fn validate_grocery_date_range(start: NaiveDate, end: NaiveDate) -> Result<i64, String> {
    validate_calendar_date(start)?;
    validate_calendar_date(end)?;
    if end < start {
        return Err("End date must be on or after start date.".into());
    }
    let inclusive_days = (end - start).num_days() + 1;
    if inclusive_days > MAX_GROCERY_RANGE_DAYS {
        return Err(format!(
            "Choose a date range of up to {MAX_GROCERY_RANGE_DAYS} days."
        ));
    }
    Ok(inclusive_days)
}

#[derive(Clone, Debug, PartialEq, Serialize, Deserialize)]
pub struct GroceryHandoffPlan {
    pub previews: Vec<GroceryRecipePreview>,
    pub skipped_unavailable: usize,
    pub truncated_over_limit: usize,
}

fn aggregate_entry_iter<'a>(
    entries: impl Iterator<Item = &'a MealPlanEntry>,
) -> GroceryHandoffSummary {
    let mut order: Vec<(Uuid, i32)> = Vec::new();
    let mut grouped: HashMap<(Uuid, i32), AggregatedMealSource> = HashMap::new();
    let mut skipped_unavailable = 0usize;

    for entry in entries {
        if !entry.is_available() {
            skipped_unavailable += 1;
            continue;
        }
        let key = (entry.recipe_id, entry.version_number);
        if let Some(existing) = grouped.get_mut(&key) {
            existing.meal_count = existing
                .meal_count
                .saturating_add(1)
                .min(MAX_GROCERY_MEAL_COUNT);
            if existing.base_servings.is_some() {
                let add = entry.target_servings.or(entry.base_servings).unwrap_or(1);
                let total = existing
                    .target_servings
                    .unwrap_or(0)
                    .saturating_add(add)
                    .min(MAX_SERVINGS);
                existing.target_servings = Some(total);
            } else {
                let add = i32::from(entry.batch_count.max(1));
                let total = existing
                    .batch_count
                    .unwrap_or(0)
                    .saturating_add(add)
                    .min(i32::from(MAX_BATCH_COUNT));
                existing.batch_count = Some(total);
            }
        } else {
            order.push(key);
            let (target_servings, batch_count) = if entry.base_servings.is_some() {
                (
                    Some(
                        entry
                            .target_servings
                            .or(entry.base_servings)
                            .unwrap_or(1)
                            .clamp(1, MAX_SERVINGS),
                    ),
                    None,
                )
            } else {
                (
                    None,
                    Some(i32::from(entry.batch_count.clamp(1, MAX_BATCH_COUNT))),
                )
            };
            grouped.insert(
                key,
                AggregatedMealSource {
                    recipe_id: entry.recipe_id,
                    version_number: entry.version_number,
                    title: entry.recipe_title.clone(),
                    base_servings: entry.base_servings,
                    target_servings,
                    batch_count,
                    meal_count: 1,
                },
            );
        }
    }

    let sources: Vec<AggregatedMealSource> = order
        .into_iter()
        .filter_map(|k| grouped.remove(&k))
        .collect();
    let exceeds_max_recipes = sources.len() > MAX_RECIPES;
    GroceryHandoffSummary {
        sources,
        skipped_unavailable,
        exceeds_max_recipes,
    }
}

/// Pure aggregation of meal plan entries for a selected set of days (`1..=7`).
/// Combines identical `(recipe_id, version_number)` pairs while keeping different
/// versions of the same recipe as separate sources.
pub fn aggregate_entries_for_grocery(
    entries: &[MealPlanEntry],
    selected_days: &[u8],
) -> GroceryHandoffSummary {
    let day_set: std::collections::HashSet<u8> = selected_days
        .iter()
        .copied()
        .filter(|d| (1..=7).contains(d))
        .collect();
    aggregate_entry_iter(entries.iter().filter(|e| day_set.contains(&e.day_of_week)))
}

/// Pure aggregation of meal plan entries falling within an inclusive calendar date range.
#[cfg(any(feature = "server", test))]
pub fn aggregate_entries_in_range(
    entries: &[MealPlanEntry],
    start: NaiveDate,
    end: NaiveDate,
) -> GroceryHandoffSummary {
    aggregate_entry_iter(entries.iter().filter(|e| {
        let d = entry_date(e.week_start, e.day_of_week);
        d >= start && d <= end
    }))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn sample_entry(
        id: i64,
        day: u8,
        recipe_id: Uuid,
        version: i32,
        base: Option<i32>,
        target: Option<i32>,
        batch: i16,
        available: bool,
    ) -> MealPlanEntry {
        MealPlanEntry {
            id,
            week_start: NaiveDate::from_ymd_opt(2026, 12, 21).unwrap(),
            day_of_week: day,
            slot_id: 1,
            position: 0,
            recipe_id,
            version_number: version,
            recipe_title: format!("Recipe v{version}"),
            base_servings: base,
            target_servings: target,
            batch_count: batch,
            availability: if available {
                EntryAvailability::Available {
                    latest_version_number: version,
                }
            } else {
                EntryAvailability::Unavailable
            },
        }
    }

    #[test]
    fn week_start_normalizes_all_days_to_iso_monday() {
        let mon = NaiveDate::from_ymd_opt(2026, 12, 21).unwrap();
        for offset in 0..7 {
            let day = mon + Duration::days(offset);
            assert_eq!(week_start_for(day), mon);
        }
        assert_eq!(parse_week_param(Some("2026-12-27")), Some(mon));
        assert_eq!(parse_week_param(Some("invalid")), None);
        assert_eq!(format_week_range(mon), "Dec 21 – Dec 27, 2026");
        let year_cross = NaiveDate::from_ymd_opt(2026, 12, 28).unwrap();
        assert_eq!(format_week_range(year_cross), "Dec 28, 2026 – Jan 3, 2027");
    }

    #[test]
    fn aggregate_sums_same_version_separates_distinct_versions_and_skips_unavailable() {
        let r1 = Uuid::new_v4();
        let r2 = Uuid::new_v4();
        let r3 = Uuid::new_v4();
        let entries = vec![
            sample_entry(1, 1, r1, 2, Some(4), Some(2), 1, true),
            sample_entry(2, 3, r1, 2, Some(4), Some(4), 1, true),
            sample_entry(3, 2, r1, 1, Some(4), Some(3), 1, true),
            sample_entry(4, 1, r2, 1, None, None, 1, true),
            sample_entry(5, 2, r2, 1, None, None, 2, true),
            sample_entry(6, 2, r3, 1, Some(2), Some(2), 1, false),
            sample_entry(7, 5, r1, 2, Some(4), Some(8), 1, true), // outside Mon-Wed
        ];

        let summary = aggregate_entries_for_grocery(&entries, &[1, 2, 3]);
        assert_eq!(summary.skipped_unavailable, 1);
        assert!(!summary.exceeds_max_recipes);
        assert_eq!(summary.sources.len(), 3);

        // r1 v2 combined across Mon (2) + Wed (4) = 6 servings across 2 meals
        assert_eq!(summary.sources[0].recipe_id, r1);
        assert_eq!(summary.sources[0].version_number, 2);
        assert_eq!(summary.sources[0].target_servings, Some(6));
        assert_eq!(summary.sources[0].meal_count, 2);

        // r1 v1 kept separate
        assert_eq!(summary.sources[1].recipe_id, r1);
        assert_eq!(summary.sources[1].version_number, 1);
        assert_eq!(summary.sources[1].target_servings, Some(3));
        assert_eq!(summary.sources[1].meal_count, 1);

        // r2 unscaled summed batches: 1 + 2 = 3 batches across 2 meals
        assert_eq!(summary.sources[2].recipe_id, r2);
        assert_eq!(summary.sources[2].base_servings, None);
        assert_eq!(summary.sources[2].batch_count, Some(3));
        assert_eq!(summary.sources[2].meal_count, 2);
    }

    #[test]
    fn save_slots_validation_enforces_bounds_and_case_insensitive_uniqueness() {
        assert!(SaveSlotsRequest {
            slots: vec![],
            reassign_removed: vec![]
        }
        .validate()
        .is_err());
        assert!(SaveSlotsRequest {
            slots: vec![
                SlotDraft {
                    id: None,
                    name: "Dinner".into()
                },
                SlotDraft {
                    id: None,
                    name: " dinner ".into()
                },
            ],
            reassign_removed: vec![],
        }
        .validate()
        .is_err());
        assert!(SaveSlotsRequest {
            slots: (0..=MAX_ACTIVE_SLOTS)
                .map(|i| SlotDraft {
                    id: None,
                    name: format!("Slot {i}")
                })
                .collect(),
            reassign_removed: vec![],
        }
        .validate()
        .is_err());
    }

    #[test]
    fn calendar_math_handles_leap_years_and_year_boundaries() {
        // Feb 2024 is a leap year (29 days).
        assert_eq!(
            month_end(2024, 2),
            Some(NaiveDate::from_ymd_opt(2024, 2, 29).unwrap())
        );
        // Feb 2026 has 28 days and starts on Sunday (grid starts Mon Jan 26, ends Sun Mar 1).
        assert_eq!(
            month_grid_bounds(2026, 2),
            Some((
                NaiveDate::from_ymd_opt(2026, 1, 26).unwrap(),
                NaiveDate::from_ymd_opt(2026, 3, 1).unwrap()
            ))
        );
        // Dec 2026 -> +1 month = Jan 2027; Jan 2026 -> -1 month = Dec 2025.
        assert_eq!(
            shift_months(NaiveDate::from_ymd_opt(2026, 12, 25).unwrap(), 1),
            NaiveDate::from_ymd_opt(2027, 1, 1).unwrap()
        );
        assert_eq!(
            shift_months(NaiveDate::from_ymd_opt(2026, 1, 15).unwrap(), -1),
            NaiveDate::from_ymd_opt(2025, 12, 1).unwrap()
        );
        // Q4 bounds.
        let dec25 = NaiveDate::from_ymd_opt(2026, 12, 25).unwrap();
        assert_eq!(
            quarter_start(dec25),
            NaiveDate::from_ymd_opt(2026, 10, 1).unwrap()
        );
        assert_eq!(
            quarter_end(dec25),
            NaiveDate::from_ymd_opt(2026, 12, 31).unwrap()
        );
    }

    #[test]
    fn aggregate_entries_in_range_filters_exact_calendar_dates() {
        let r1 = Uuid::new_v4();
        let e1 = sample_entry(1, 1, r1, 1, Some(4), Some(2), 1, true); // Dec 21
        let e2 = sample_entry(2, 5, r1, 1, Some(4), Some(4), 1, true); // Dec 25
        let e3 = sample_entry(3, 7, r1, 1, Some(4), Some(6), 1, true); // Dec 27
        let summary = aggregate_entries_in_range(
            &[e1, e2, e3],
            NaiveDate::from_ymd_opt(2026, 12, 22).unwrap(),
            NaiveDate::from_ymd_opt(2026, 12, 26).unwrap(),
        );
        assert_eq!(summary.sources.len(), 1);
        assert_eq!(summary.sources[0].target_servings, Some(4));
        assert_eq!(summary.sources[0].meal_count, 1);
    }

    #[test]
    fn validate_grocery_date_range_enforces_inclusive_bounds_and_years() {
        let start = NaiveDate::from_ymd_opt(2026, 1, 1).unwrap();
        assert_eq!(validate_grocery_date_range(start, start), Ok(1));
        assert_eq!(
            validate_grocery_date_range(start, start + Duration::days(MAX_GROCERY_RANGE_DAYS - 1)),
            Ok(MAX_GROCERY_RANGE_DAYS)
        );
        assert!(
            validate_grocery_date_range(start, start + Duration::days(MAX_GROCERY_RANGE_DAYS))
                .is_err()
        );
        assert!(validate_grocery_date_range(start, start - Duration::days(1)).is_err());
        assert!(validate_grocery_date_range(NaiveDate::MIN, NaiveDate::MIN).is_err());
        assert!(month_grid_bounds(-262_143, 1).is_none());
        assert_eq!(week_start_for(NaiveDate::MIN), NaiveDate::MIN);
    }

    #[test]
    fn calendar_view_parse_and_format_date_range_cover_edge_cases() {
        assert_eq!(CalendarView::parse(None), CalendarView::Week);
        assert_eq!(CalendarView::parse(Some("  MONTH ")), CalendarView::Month);
        assert_eq!(CalendarView::parse(Some("quarter")), CalendarView::Quarter);
        assert_eq!(CalendarView::parse(Some("Year")), CalendarView::Year);
        assert_eq!(CalendarView::parse(Some("unknown")), CalendarView::Week);

        let d1 = NaiveDate::from_ymd_opt(2026, 12, 25).unwrap();
        assert_eq!(format_date_range(d1, d1), "Dec 25, 2026");
        assert_eq!(
            format_date_range(d1, NaiveDate::from_ymd_opt(2026, 12, 31).unwrap()),
            "Dec 25 – Dec 31, 2026"
        );
        assert_eq!(
            format_date_range(d1, NaiveDate::from_ymd_opt(2027, 1, 3).unwrap()),
            "Dec 25, 2026 – Jan 3, 2027"
        );
    }
}
