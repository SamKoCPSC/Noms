//! NOMS-030: Private weekly meal planner under `/kitchen/meal-plan` plus
//! reusable Quick-Add modal for recipe and version detail pages.
use crate::api::grocery_list::{find_grocery_recipes, GroceryRecipeOption};
use crate::api::meal_plan::*;
use crate::auth::account_binding::use_form_account;
use crate::components::base::SharedModal;
use crate::grocery::{MAX_RECIPES, MAX_SERVINGS};
use crate::meal_plan::*;
use crate::Route;
use chrono::{Datelike, Duration, NaiveDate};
use dioxus::prelude::*;
use uuid::Uuid;

fn local_today() -> NaiveDate {
    #[cfg(target_arch = "wasm32")]
    {
        let now = js_sys::Date::new_0();
        let y = now.get_full_year() as i32;
        let m = now.get_month() + 1;
        let d = now.get_date();
        NaiveDate::from_ymd_opt(y, m, d).unwrap_or_else(|| chrono::Utc::now().date_naive())
    }
    #[cfg(not(target_arch = "wasm32"))]
    {
        chrono::Utc::now().date_naive()
    }
}

fn friendly_error(err: &ServerFnError) -> String {
    match err {
        ServerFnError::ServerError { message, .. } if !message.trim().is_empty() => message.clone(),
        _ => "Something went wrong. Please retry.".into(),
    }
}

#[derive(Clone, PartialEq)]
enum ActiveModal {
    Add {
        day: u8,
        slot_id: i64,
        slot_name: String,
    },
    Move {
        entry: MealPlanEntry,
        duplicate: bool,
    },
    CustomizeSlots,
    CopyWeek,
    GenerateGrocery,
}

#[component]
pub fn MealPlan(week: Option<String>) -> Element {
    let navigator = use_navigator();
    let account = use_form_account();

    // Resolve default week client-side so browser local timezone is respected without SSR mismatch.
    let mut local_default = use_signal(|| None::<NaiveDate>);
    use_effect(move || {
        if local_default().is_none() {
            local_default.set(Some(week_start_for(local_today())));
        }
    });

    let parsed_week = parse_week_param(week.as_deref());
    let active_week = parsed_week.or(local_default());
    let today = local_default().map(|_| local_today());

    let mut revision = use_signal(|| 0_u64);
    let mut modal = use_signal(|| None::<ActiveModal>);
    let mut banner = use_signal(|| None::<(bool, String)>);
    let mut busy = use_signal(|| false);
    let mut dragging = use_signal(|| None::<i64>);
    let mut drop_target = use_signal(|| None::<(u8, i64)>);

    let week_plan = use_resource(use_reactive((&parsed_week,), move |(parsed,)| {
        let owner = account();
        let target = parsed.or(local_default());
        let _rev = revision();
        async move {
            match target {
                Some(ws) => get_meal_plan_week(owner, ws).await.map(Some),
                None => Ok(None),
            }
        }
    }));

    let mut go_week = move |target: NaiveDate| {
        let normalized = week_start_for(target);
        banner.set(None);
        navigator.push(Route::MealPlan {
            week: Some(normalized.format("%Y-%m-%d").to_string()),
        });
    };

    let Some(week_start) = active_week else {
        return rsx! {
            section { class: "container meal-plan-page",
                p { role: "status", "Loading meal plan…" }
            }
        };
    };

    let prev_week = week_start - Duration::days(7);
    let next_week = week_start + Duration::days(7);
    let this_week = local_default().unwrap_or(week_start);

    let plan_read = week_plan.read();
    let plan_opt = match plan_read.as_ref() {
        Some(Ok(Some(plan))) => Some(plan.clone()),
        _ => None,
    };

    rsx! {
        section { class: "container meal-plan-page", aria_label: "Weekly meal plan",
            div { class: "meal-plan-toolbar",
                div { class: "meal-plan-nav",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_week(prev_week),
                        "← Prev"
                    }
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_week(this_week),
                        "This week"
                    }
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_week(next_week),
                        "Next →"
                    }
                    h1 { class: "meal-plan-range", "{format_week_range(week_start)}" }
                    input {
                        class: "neumo-inset input meal-plan-date-jump",
                        r#type: "date",
                        aria_label: "Jump to week containing date",
                        value: "{week_start.format(\"%Y-%m-%d\")}",
                        onchange: move |e| {
                            if let Some(d) = parse_week_param(Some(&e.value())) {
                                go_week(d);
                            }
                        },
                    }
                }
                div { class: "meal-plan-actions",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: busy() || plan_opt.is_none(),
                        onclick: move |_| modal.set(Some(ActiveModal::CustomizeSlots)),
                        "Customize slots"
                    }
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: busy() || plan_opt.is_none(),
                        onclick: move |_| modal.set(Some(ActiveModal::CopyWeek)),
                        "Copy week"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "button",
                        disabled: busy() || plan_opt.is_none(),
                        onclick: move |_| modal.set(Some(ActiveModal::GenerateGrocery)),
                        "Generate grocery list"
                    }
                }
            }

            if let Some((is_err, msg)) = banner() {
                div {
                    class: if is_err { "meal-plan-banner meal-plan-banner--error" } else { "meal-plan-banner" },
                    role: if is_err { "alert" } else { "status" },
                    span { "{msg}" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Dismiss message",
                        onclick: move |_| banner.set(None),
                        "✕"
                    }
                }
            }

            match plan_read.as_ref() {
                None | Some(Ok(None)) => rsx! {
                    p { role: "status", "Loading meal plan…" }
                },
                Some(Err(err)) => rsx! {
                    div { class: "meal-plan-banner meal-plan-banner--error", role: "alert",
                        span { "{friendly_error(err)}" }
                        button {
                            class: "btn btn-secondary",
                            r#type: "button",
                            onclick: move |_| revision += 1,
                            "Retry"
                        }
                    }
                },
                Some(Ok(Some(plan))) => {
                    let active_slots: Vec<MealSlot> =
                        plan.slots.iter().filter(|s| !s.archived).cloned().collect();
                    rsx! {
                        div { class: "meal-plan-grid",
                            for day in 1_u8..=7_u8 {
                                {
                                    let day_date = week_start + Duration::days(i64::from(day - 1));
                                    let is_today = today == Some(day_date);
                                    let day_entries: Vec<MealPlanEntry> = plan
                                        .entries
                                        .iter()
                                        .filter(|e| e.day_of_week == day)
                                        .cloned()
                                        .collect();
                                    let visible_slots: Vec<MealSlot> = plan
                                        .slots
                                        .iter()
                                        .filter(|s| {
                                            !s.archived
                                                || day_entries.iter().any(|e| e.slot_id == s.id)
                                        })
                                        .cloned()
                                        .collect();
                                    rsx! {
                                        section {
                                            key: "{day}",
                                            class: if is_today { "meal-day meal-day--today" } else { "meal-day" },
                                            aria_label: "{DAY_FULL_NAMES[(day - 1) as usize]} {day_date.format(\"%b %-d\")}",
                                            header { class: "meal-day__head",
                                                div {
                                                    span { class: "meal-day__name", "{DAY_SHORT_NAMES[(day - 1) as usize]} " }
                                                    span { class: "meal-day__date", "{day_date.format(\"%-d\")}" }
                                                }
                                                if is_today {
                                                    span { class: "meal-day__today-pill", "Today" }
                                                } else if !day_entries.is_empty() {
                                                    span { class: "meal-day__date",
                                                        "{day_entries.len()} "
                                                        if day_entries.len() == 1 { "meal" } else { "meals" }
                                                    }
                                                }
                                            }
                                            for slot in visible_slots {
                                                {
                                                    let slot_id = slot.id;
                                                    let slot_name = slot.name.clone();
                                                    let is_archived = slot.archived;
                                                    let is_drop = drop_target() == Some((day, slot_id));
                                                    let slot_entries: Vec<MealPlanEntry> = day_entries
                                                        .iter()
                                                        .filter(|e| e.slot_id == slot_id)
                                                        .cloned()
                                                        .collect();
                                                    rsx! {
                                                        div {
                                                            key: "{day}-{slot_id}",
                                                            class: if is_drop {
                                                                "meal-slot meal-slot--drop-active"
                                                            } else if is_archived {
                                                                "meal-slot meal-slot--archived"
                                                            } else {
                                                                "meal-slot"
                                                            },
                                                            ondragover: move |evt| {
                                                                if !is_archived && dragging().is_some() {
                                                                    evt.prevent_default();
                                                                    if drop_target() != Some((day, slot_id)) {
                                                                        drop_target.set(Some((day, slot_id)));
                                                                    }
                                                                }
                                                            },
                                                            ondragleave: move |_| {
                                                                if drop_target() == Some((day, slot_id)) {
                                                                    drop_target.set(None);
                                                                }
                                                            },
                                                            ondrop: move |evt| {
                                                                evt.prevent_default();
                                                                drop_target.set(None);
                                                                if is_archived || busy() {
                                                                    return;
                                                                }
                                                                if let Some(entry_id) = dragging.take() {
                                                                    busy.set(true);
                                                                    spawn(async move {
                                                                        match update_meal_plan_entry(
                                                                            account(),
                                                                            UpdateEntryRequest {
                                                                                entry_id,
                                                                                week_start: None,
                                                                                day_of_week: Some(day),
                                                                                slot_id: Some(slot_id),
                                                                                position: None,
                                                                                target_servings: None,
                                                                                batch_count: None,
                                                                            },
                                                                        )
                                                                        .await
                                                                        {
                                                                            Ok(()) => revision += 1,
                                                                            Err(err) => banner.set(Some((true, friendly_error(&err)))),
                                                                        }
                                                                        busy.set(false);
                                                                    });
                                                                }
                                                            },
                                                            div { class: "meal-slot__header",
                                                                span { class: "meal-slot__label", "{slot_name}" }
                                                                if is_archived {
                                                                    span { class: "meal-slot__archived-tag", "Archived" }
                                                                }
                                                            }
                                                            for (idx, entry) in slot_entries.iter().enumerate() {
                                                                MealCard {
                                                                    key: "{entry.id}",
                                                                    entry: entry.clone(),
                                                                    can_move_up: idx > 0,
                                                                    can_move_down: idx + 1 < slot_entries.len(),
                                                                    busy: busy(),
                                                                    on_drag_start: move |id| dragging.set(Some(id)),
                                                                    on_drag_end: move |_| {
                                                                        dragging.set(None);
                                                                        drop_target.set(None);
                                                                    },
                                                                    on_change_amount: move |(id, servings, batch): (i64, Option<i32>, Option<i16>)| {
                                                                        busy.set(true);
                                                                        spawn(async move {
                                                                            match update_meal_plan_entry(
                                                                                account(),
                                                                                UpdateEntryRequest {
                                                                                    entry_id: id,
                                                                                    week_start: None,
                                                                                    day_of_week: None,
                                                                                    slot_id: None,
                                                                                    position: None,
                                                                                    target_servings: servings,
                                                                                    batch_count: batch,
                                                                                },
                                                                            )
                                                                            .await
                                                                            {
                                                                                Ok(()) => revision += 1,
                                                                                Err(err) => banner.set(Some((true, friendly_error(&err)))),
                                                                            }
                                                                            busy.set(false);
                                                                        });
                                                                    },
                                                                    on_reorder: move |(id, new_pos): (i64, i32)| {
                                                                        busy.set(true);
                                                                        spawn(async move {
                                                                            match update_meal_plan_entry(
                                                                                account(),
                                                                                UpdateEntryRequest {
                                                                                    entry_id: id,
                                                                                    week_start: None,
                                                                                    day_of_week: None,
                                                                                    slot_id: None,
                                                                                    position: Some(new_pos),
                                                                                    target_servings: None,
                                                                                    batch_count: None,
                                                                                },
                                                                            )
                                                                            .await
                                                                            {
                                                                                Ok(()) => revision += 1,
                                                                                Err(err) => banner.set(Some((true, friendly_error(&err)))),
                                                                            }
                                                                            busy.set(false);
                                                                        });
                                                                    },
                                                                    on_update_version: move |id: i64| {
                                                                        busy.set(true);
                                                                        spawn(async move {
                                                                            match update_meal_plan_entry_version(account(), id).await {
                                                                                Ok(()) => {
                                                                                    banner.set(Some((false, "Updated meal to latest recipe version.".into())));
                                                                                    revision += 1;
                                                                                }
                                                                                Err(err) => banner.set(Some((true, friendly_error(&err)))),
                                                                            }
                                                                            busy.set(false);
                                                                        });
                                                                    },
                                                                    on_open_move: move |(e, dup)| modal.set(Some(ActiveModal::Move { entry: e, duplicate: dup })),
                                                                    on_remove: move |id: i64| {
                                                                        busy.set(true);
                                                                        spawn(async move {
                                                                            match remove_meal_plan_entry(account(), id).await {
                                                                                Ok(()) => revision += 1,
                                                                                Err(err) => banner.set(Some((true, friendly_error(&err)))),
                                                                            }
                                                                            busy.set(false);
                                                                        });
                                                                    },
                                                                }
                                                            }
                                                            if !is_archived {
                                                                button {
                                                                    class: "meal-add-btn",
                                                                    r#type: "button",
                                                                    disabled: busy(),
                                                                    onclick: {
                                                                        let slot_name = slot_name.clone();
                                                                        move |_| {
                                                                            modal.set(Some(ActiveModal::Add {
                                                                                day,
                                                                                slot_id,
                                                                                slot_name: slot_name.clone(),
                                                                            }));
                                                                        }
                                                                    },
                                                                    "+ Add"
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }

                        match modal() {
                            Some(ActiveModal::Add { day, slot_id, slot_name }) => rsx! {
                                AddMealModal {
                                    week_start,
                                    day,
                                    slot_id,
                                    slot_name,
                                    on_close: move |_| modal.set(None),
                                    on_added: move |title: String| {
                                        modal.set(None);
                                        banner.set(Some((false, format!("Added {title} to your meal plan."))));
                                        revision += 1;
                                    },
                                }
                            },
                            Some(ActiveModal::Move { entry, duplicate }) => rsx! {
                                MoveEntryModal {
                                    entry,
                                    duplicate,
                                    slots: active_slots.clone(),
                                    on_close: move |_| modal.set(None),
                                    on_saved: move |msg: String| {
                                        modal.set(None);
                                        banner.set(Some((false, msg)));
                                        revision += 1;
                                    },
                                }
                            },
                            Some(ActiveModal::CustomizeSlots) => rsx! {
                                CustomizeSlotsModal {
                                    slots: active_slots.clone(),
                                    on_close: move |_| modal.set(None),
                                    on_saved: move |_| {
                                        modal.set(None);
                                        banner.set(Some((false, "Saved meal slots.".into())));
                                        revision += 1;
                                    },
                                }
                            },
                            Some(ActiveModal::CopyWeek) => rsx! {
                                CopyWeekModal {
                                    target_week: week_start,
                                    on_close: move |_| modal.set(None),
                                    on_copied: move |res: CopyWeekResult| {
                                        modal.set(None);
                                        let msg = if res.skipped_unavailable > 0 {
                                            format!(
                                                "Copied {} meal{} ({} unavailable skipped).",
                                                res.copied,
                                                if res.copied == 1 { "" } else { "s" },
                                                res.skipped_unavailable
                                            )
                                        } else {
                                            format!(
                                                "Copied {} meal{} into this week.",
                                                res.copied,
                                                if res.copied == 1 { "" } else { "s" }
                                            )
                                        };
                                        banner.set(Some((false, msg)));
                                        revision += 1;
                                    },
                                }
                            },
                            Some(ActiveModal::GenerateGrocery) => rsx! {
                                GenerateGroceryModal {
                                    week_start,
                                    entries: plan.entries.clone(),
                                    on_close: move |_| modal.set(None),
                                }
                            },
                            None => rsx! {},
                        }
                    }
                }
            }
        }
    }
}

#[component]
fn MealCard(
    entry: MealPlanEntry,
    can_move_up: bool,
    can_move_down: bool,
    busy: bool,
    on_drag_start: EventHandler<i64>,
    on_drag_end: EventHandler<()>,
    on_change_amount: EventHandler<(i64, Option<i32>, Option<i16>)>,
    on_reorder: EventHandler<(i64, i32)>,
    on_update_version: EventHandler<i64>,
    on_open_move: EventHandler<(MealPlanEntry, bool)>,
    on_remove: EventHandler<i64>,
) -> Element {
    let id = entry.id;
    let available = entry.is_available();
    let newer = entry.newer_version();
    let is_scaled = entry.base_servings.is_some();
    let current_servings = entry.target_servings.or(entry.base_servings).unwrap_or(1);
    let current_batch = entry.batch_count;
    let entry_for_move = entry.clone();
    let entry_for_dup = entry.clone();

    rsx! {
        article {
            class: if available { "meal-card" } else { "meal-card meal-card--unavailable" },
            draggable: available && !busy,
            ondragstart: move |_| {
                if available {
                    on_drag_start.call(id);
                }
            },
            ondragend: move |_| on_drag_end.call(()),
            div { class: "meal-card__top",
                if available {
                    Link {
                        class: "meal-card__title",
                        to: Route::RecipeVersionDetail {
                            id: entry.recipe_id.to_string(),
                            version_number: entry.version_number,
                        },
                        "{entry.recipe_title}"
                    }
                } else {
                    span { class: "meal-card__title", "{entry.recipe_title}" }
                }
                span { class: "meal-card__version", "v{entry.version_number}" }
            }
            if let Some(latest) = newer {
                button {
                    class: "meal-card__update",
                    r#type: "button",
                    disabled: busy,
                    onclick: move |_| on_update_version.call(id),
                    "Update to v{latest}"
                }
            }
            if !available {
                span { class: "meal-card__unavailable", "Unavailable" }
            }
            div { class: "meal-card__footer",
                if available {
                    div { class: "meal-stepper",
                        button {
                            r#type: "button",
                            aria_label: if is_scaled { "Decrease servings" } else { "Decrease batches" },
                            disabled: busy || (is_scaled && current_servings <= 1) || (!is_scaled && current_batch <= 1),
                            onclick: move |_| {
                                if is_scaled {
                                    on_change_amount.call((id, Some((current_servings - 1).max(1)), None));
                                } else {
                                    on_change_amount.call((id, None, Some((current_batch - 1).max(1))));
                                }
                            },
                            "−"
                        }
                        span {
                            if is_scaled {
                                "{current_servings} serv"
                            } else {
                                "{current_batch}×"
                            }
                        }
                        button {
                            r#type: "button",
                            aria_label: if is_scaled { "Increase servings" } else { "Increase batches" },
                            disabled: busy || (is_scaled && current_servings >= MAX_SERVINGS) || (!is_scaled && current_batch >= MAX_BATCH_COUNT),
                            onclick: move |_| {
                                if is_scaled {
                                    on_change_amount.call((id, Some((current_servings + 1).min(MAX_SERVINGS)), None));
                                } else {
                                    on_change_amount.call((id, None, Some((current_batch + 1).min(MAX_BATCH_COUNT))));
                                }
                            },
                            "+"
                        }
                    }
                }
                div { class: "meal-card__controls",
                    if can_move_up {
                        button {
                            class: "meal-icon-btn",
                            r#type: "button",
                            title: "Move up",
                            aria_label: "Move {entry.recipe_title} up",
                            disabled: busy,
                            onclick: move |_| on_reorder.call((id, (entry.position - 1).max(0))),
                            "↑"
                        }
                    }
                    if can_move_down {
                        button {
                            class: "meal-icon-btn",
                            r#type: "button",
                            title: "Move down",
                            aria_label: "Move {entry.recipe_title} down",
                            disabled: busy,
                            onclick: move |_| on_reorder.call((id, entry.position + 1)),
                            "↓"
                        }
                    }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        title: "Move meal",
                        aria_label: "Move {entry.recipe_title}",
                        disabled: busy,
                        onclick: move |_| on_open_move.call((entry_for_move.clone(), false)),
                        "⇄"
                    }
                    if available {
                        button {
                            class: "meal-icon-btn",
                            r#type: "button",
                            title: "Duplicate meal",
                            aria_label: "Duplicate {entry.recipe_title}",
                            disabled: busy,
                            onclick: move |_| on_open_move.call((entry_for_dup.clone(), true)),
                            "⧉"
                        }
                    }
                    button {
                        class: "meal-icon-btn meal-icon-btn--danger",
                        r#type: "button",
                        title: "Remove meal",
                        aria_label: "Remove {entry.recipe_title}",
                        disabled: busy,
                        onclick: move |_| on_remove.call(id),
                        "✕"
                    }
                }
            }
        }
    }
}

#[component]
fn AddMealModal(
    week_start: NaiveDate,
    day: u8,
    slot_id: i64,
    slot_name: String,
    on_close: EventHandler<()>,
    on_added: EventHandler<String>,
) -> Element {
    let account = use_form_account();
    let mut query_input = use_signal(String::new);
    let mut submitted_query = use_signal(String::new);
    let mut selected = use_signal(|| None::<GroceryRecipeOption>);
    let mut amount_input = use_signal(String::new);
    let mut saving = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);

    let results = use_resource(move || {
        let owner = account();
        let q = submitted_query();
        async move { find_grocery_recipes(owner, q, 0).await }
    });

    let day_date = week_start + Duration::days(i64::from(day - 1));
    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let Some(choice) = selected() else {
            error.set(Some("Choose a recipe to add.".into()));
            return;
        };
        let (target_servings, batch_count) = if choice.servings.is_some_and(|s| s > 0) {
            let val = amount_input().trim().parse::<i32>().ok();
            if val.is_none_or(|v| !(1..=MAX_SERVINGS).contains(&v)) {
                error.set(Some("Servings must be between 1 and 10,000.".into()));
                return;
            }
            (val, None)
        } else {
            let val = amount_input().trim().parse::<i16>().ok();
            if val.is_none_or(|v| !(1..=MAX_BATCH_COUNT).contains(&v)) {
                error.set(Some("Batch count must be between 1 and 100.".into()));
                return;
            }
            (None, val)
        };

        saving.set(true);
        error.set(None);
        let title = choice.title.clone();
        spawn(async move {
            match add_meal_plan_entry(
                account(),
                AddEntryRequest {
                    week_start,
                    day_of_week: day,
                    slot_id,
                    recipe_id: choice.id,
                    version_number: None,
                    target_servings,
                    batch_count,
                },
            )
            .await
            {
                Ok(_) => on_added.call(title),
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            saving.set(false);
        });
    };

    rsx! {
        SharedModal {
            aria_labelledby: "add-meal-heading",
            focus_selector: "#meal-recipe-search",
            pending: saving(),
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "meal-modal__head",
                    h2 { id: "add-meal-heading", "Add meal" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                p { class: "meal-modal__sub",
                    "{DAY_FULL_NAMES[(day - 1) as usize]}, {day_date.format(\"%b %-d\")} · {slot_name}"
                }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "meal-recipe-search", "Find a recipe" }
                    div { class: "meal-slot-editor-row",
                        input {
                            id: "meal-recipe-search",
                            class: "neumo-inset input",
                            r#type: "search",
                            placeholder: "Search your recipes or public recipes…",
                            value: "{query_input}",
                            oninput: move |e| {
                                let val = e.value();
                                query_input.set(val.clone());
                                if val.trim().is_empty() && !submitted_query().is_empty() {
                                    submitted_query.set(String::new());
                                }
                            },
                            onkeydown: move |e| {
                                if e.key() == Key::Enter {
                                    e.prevent_default();
                                    submitted_query.set(query_input().trim().to_string());
                                }
                            },
                        }
                        button {
                            class: "btn btn-secondary",
                            r#type: "button",
                            onclick: move |_| submitted_query.set(query_input().trim().to_string()),
                            "Search"
                        }
                    }
                }
                div { class: "meal-search-results",
                    match results.read().as_ref() {
                        None => rsx! { p { role: "status", "Searching recipes…" } },
                        Some(Err(err)) => rsx! { p { role: "alert", "{friendly_error(err)}" } },
                        Some(Ok(list)) if list.is_empty() => rsx! { p { class: "meal-modal__sub", "No matching recipes found." } },
                        Some(Ok(list)) => rsx! {
                            for item in list {
                                {
                                    let opt = item.clone();
                                    let is_selected = selected().as_ref().is_some_and(|s| s.id == opt.id);
                                    rsx! {
                                        button {
                                            key: "{opt.id}",
                                            r#type: "button",
                                            class: if is_selected { "meal-search-item meal-search-item--selected" } else { "meal-search-item" },
                                            onclick: move |_| {
                                                let default_val = opt
                                                    .servings
                                                    .filter(|s| *s > 0)
                                                    .map(|s| s.to_string())
                                                    .unwrap_or_else(|| "1".into());
                                                amount_input.set(default_val);
                                                selected.set(Some(opt.clone()));
                                            },
                                            strong { "{item.title}" }
                                            small {
                                                if let Some(s) = item.servings.filter(|s| *s > 0) {
                                                    "{s} serv"
                                                } else {
                                                    "Batch (1×)"
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if let Some(choice) = selected() {
                    div { class: "meal-modal__field",
                        label { class: "meal-modal__label", r#for: "meal-amount-input",
                            if choice.servings.is_some_and(|s| s > 0) { "Servings" } else { "Batches" }
                        }
                        input {
                            id: "meal-amount-input",
                            class: "neumo-inset input",
                            r#type: "number",
                            min: 1,
                            max: if choice.servings.is_some_and(|s| s > 0) { MAX_SERVINGS } else { i32::from(MAX_BATCH_COUNT) },
                            value: "{amount_input}",
                            oninput: move |e| amount_input.set(e.value()),
                        }
                    }
                }
                if let Some(msg) = error() {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: saving() || selected().is_none(),
                        if saving() { "Adding…" } else { "Add to plan" }
                    }
                }
            }
        }
    }
}

#[component]
fn MoveEntryModal(
    entry: MealPlanEntry,
    duplicate: bool,
    slots: Vec<MealSlot>,
    on_close: EventHandler<()>,
    on_saved: EventHandler<String>,
) -> Element {
    let account = use_form_account();
    let mut week_str = use_signal(|| entry.week_start.format("%Y-%m-%d").to_string());
    let mut day = use_signal(|| entry.day_of_week);
    let default_slot = slots
        .iter()
        .find(|s| s.id == entry.slot_id)
        .or_else(|| slots.first())
        .map(|s| s.id)
        .unwrap_or(entry.slot_id);
    let mut slot_id = use_signal(|| default_slot);
    let mut saving = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);

    let entry_id = entry.id;
    let title = entry.recipe_title.clone();
    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let Some(target_week) = parse_week_param(Some(&week_str())) else {
            error.set(Some("Choose a valid week.".into()));
            return;
        };
        saving.set(true);
        error.set(None);
        let title = title.clone();
        spawn(async move {
            let res = if duplicate {
                duplicate_meal_plan_entry(
                    account(),
                    DuplicateEntryRequest {
                        entry_id,
                        week_start: target_week,
                        day_of_week: day(),
                        slot_id: slot_id(),
                    },
                )
                .await
                .map(|_| format!("Duplicated {title}."))
            } else {
                update_meal_plan_entry(
                    account(),
                    UpdateEntryRequest {
                        entry_id,
                        week_start: Some(target_week),
                        day_of_week: Some(day()),
                        slot_id: Some(slot_id()),
                        position: None,
                        target_servings: None,
                        batch_count: None,
                    },
                )
                .await
                .map(|_| format!("Moved {title}."))
            };
            match res {
                Ok(msg) => on_saved.call(msg),
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            saving.set(false);
        });
    };

    rsx! {
        SharedModal {
            aria_labelledby: "move-meal-heading",
            focus_selector: "#move-week-date",
            pending: saving(),
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "meal-modal__head",
                    h2 { id: "move-meal-heading",
                        if duplicate { "Duplicate meal" } else { "Move meal" }
                    }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                p { class: "meal-modal__sub", "{entry.recipe_title} · v{entry.version_number}" }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "move-week-date", "Week" }
                    input {
                        id: "move-week-date",
                        class: "neumo-inset input",
                        r#type: "date",
                        value: "{week_str}",
                        oninput: move |e| week_str.set(e.value()),
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Day" }
                    div { class: "meal-pill-group",
                        for d in 1_u8..=7_u8 {
                            button {
                                key: "{d}",
                                r#type: "button",
                                class: "meal-pill",
                                aria_pressed: day() == d,
                                onclick: move |_| day.set(d),
                                "{DAY_SHORT_NAMES[(d - 1) as usize]}"
                            }
                        }
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Meal slot" }
                    div { class: "meal-pill-group",
                        for s in &slots {
                            {
                                let sid = s.id;
                                rsx! {
                                    button {
                                        key: "{sid}",
                                        r#type: "button",
                                        class: "meal-pill",
                                        aria_pressed: slot_id() == sid,
                                        onclick: move |_| slot_id.set(sid),
                                        "{s.name}"
                                    }
                                }
                            }
                        }
                    }
                }
                if let Some(msg) = error() {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: saving(),
                        if saving() {
                            "Saving…"
                        } else if duplicate {
                            "Duplicate"
                        } else {
                            "Move"
                        }
                    }
                }
            }
        }
    }
}

#[component]
fn CustomizeSlotsModal(
    slots: Vec<MealSlot>,
    on_close: EventHandler<()>,
    on_saved: EventHandler<()>,
) -> Element {
    let account = use_form_account();
    let mut drafts = use_signal(move || {
        slots
            .into_iter()
            .map(|s| SlotDraft {
                id: Some(s.id),
                name: s.name,
            })
            .collect::<Vec<_>>()
    });
    let mut new_name = use_signal(String::new);
    let mut saving = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);

    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let mut slots_to_save = drafts();
        let pending_new = new_name().trim().to_string();
        if !pending_new.is_empty() && slots_to_save.len() < MAX_ACTIVE_SLOTS {
            slots_to_save.push(SlotDraft {
                id: None,
                name: pending_new,
            });
            drafts.set(slots_to_save.clone());
            new_name.set(String::new());
        }
        let req = SaveSlotsRequest {
            slots: slots_to_save,
            reassign_removed: vec![],
        };
        if let Err(msg) = req.validate() {
            error.set(Some(msg));
            return;
        }
        saving.set(true);
        error.set(None);
        spawn(async move {
            match save_meal_plan_slots(account(), req).await {
                Ok(_) => on_saved.call(()),
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            saving.set(false);
        });
    };

    rsx! {
        SharedModal {
            aria_labelledby: "slots-heading",
            focus_selector: "#new-slot-name",
            pending: saving(),
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "meal-modal__head",
                    h2 { id: "slots-heading", "Customize meal slots" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                p { class: "meal-modal__sub",
                    "Add, rename, reorder or remove slots (up to {MAX_ACTIVE_SLOTS}). Meals in removed slots stay archived in past weeks."
                }
                div { class: "meal-slot-editor-list",
                    for (idx, slot) in drafts().iter().enumerate() {
                        div { key: "{idx}-{slot.id.unwrap_or(-1)}", class: "meal-slot-editor-row",
                            input {
                                class: "neumo-inset input",
                                maxlength: "{MAX_SLOT_NAME_CHARS}",
                                value: "{slot.name}",
                                aria_label: "Slot {idx + 1} name",
                                oninput: move |e| {
                                    if let Some(item) = drafts.write().get_mut(idx) {
                                        item.name = e.value();
                                    }
                                },
                            }
                            button {
                                class: "meal-icon-btn",
                                r#type: "button",
                                aria_label: "Move slot up",
                                disabled: saving() || idx == 0,
                                onclick: move |_| {
                                    let mut list = drafts.write();
                                    if idx > 0 && idx < list.len() {
                                        list.swap(idx - 1, idx);
                                    }
                                },
                                "↑"
                            }
                            button {
                                class: "meal-icon-btn",
                                r#type: "button",
                                aria_label: "Move slot down",
                                disabled: saving() || idx + 1 >= drafts().len(),
                                onclick: move |_| {
                                    let mut list = drafts.write();
                                    if idx + 1 < list.len() {
                                        list.swap(idx, idx + 1);
                                    }
                                },
                                "↓"
                            }
                            button {
                                class: "meal-icon-btn meal-icon-btn--danger",
                                r#type: "button",
                                aria_label: "Remove slot",
                                disabled: saving() || drafts().len() <= 1,
                                onclick: move |_| {
                                    if drafts().len() > 1 {
                                        drafts.write().remove(idx);
                                    }
                                },
                                "✕"
                            }
                        }
                    }
                }
                if drafts().len() < MAX_ACTIVE_SLOTS {
                    div { class: "meal-slot-editor-row",
                        input {
                            id: "new-slot-name",
                            class: "neumo-inset input",
                            placeholder: "New slot (e.g. Pre-workout, Dessert)…",
                            maxlength: "{MAX_SLOT_NAME_CHARS}",
                            value: "{new_name}",
                            oninput: move |e| new_name.set(e.value()),
                        }
                        button {
                            class: "btn btn-secondary",
                            r#type: "button",
                            disabled: saving() || new_name().trim().is_empty(),
                            onclick: move |_| {
                                let trimmed = new_name().trim().to_string();
                                if !trimmed.is_empty() && drafts().len() < MAX_ACTIVE_SLOTS {
                                    drafts.write().push(SlotDraft { id: None, name: trimmed });
                                    new_name.set(String::new());
                                }
                            },
                            "Add slot"
                        }
                    }
                }
                if let Some(msg) = error() {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: saving(),
                        if saving() { "Saving…" } else { "Save slots" }
                    }
                }
            }
        }
    }
}

#[component]
fn CopyWeekModal(
    target_week: NaiveDate,
    on_close: EventHandler<()>,
    on_copied: EventHandler<CopyWeekResult>,
) -> Element {
    let account = use_form_account();
    let default_source = target_week - Duration::days(7);
    let mut source_str = use_signal(|| default_source.format("%Y-%m-%d").to_string());
    let mut saving = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);

    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let Some(source_week) = parse_week_param(Some(&source_str())) else {
            error.set(Some("Choose a valid source week.".into()));
            return;
        };
        saving.set(true);
        error.set(None);
        spawn(async move {
            match copy_meal_plan_week(
                account(),
                CopyWeekRequest {
                    source_week_start: source_week,
                    target_week_start: target_week,
                },
            )
            .await
            {
                Ok(res) => on_copied.call(res),
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            saving.set(false);
        });
    };

    rsx! {
        SharedModal {
            aria_labelledby: "copy-week-heading",
            focus_selector: "#copy-source-week",
            pending: saving(),
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "meal-modal__head",
                    h2 { id: "copy-week-heading", "Copy week" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                p { class: "meal-modal__sub",
                    "Append meals into {format_week_range(target_week)}. Pinned versions are kept and unavailable recipes are skipped."
                }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "copy-source-week", "Copy from week containing" }
                    input {
                        id: "copy-source-week",
                        class: "neumo-inset input",
                        r#type: "date",
                        value: "{source_str}",
                        oninput: move |e| source_str.set(e.value()),
                    }
                }
                if let Some(msg) = error() {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: saving(),
                        if saving() { "Copying…" } else { "Copy meals" }
                    }
                }
            }
        }
    }
}

#[component]
fn GenerateGroceryModal(
    week_start: NaiveDate,
    entries: Vec<MealPlanEntry>,
    on_close: EventHandler<()>,
) -> Element {
    let navigator = use_navigator();
    let mut selected_days = use_signal(|| vec![1_u8, 2, 3, 4, 5, 6, 7]);
    let days = selected_days();
    let summary = aggregate_entries_for_grocery(&entries, &days);

    let is_full = days == vec![1, 2, 3, 4, 5, 6, 7];
    let is_first_half = days == vec![1, 2, 3];
    let is_second_half = days == vec![4, 5, 6, 7];

    rsx! {
        SharedModal {
            aria_labelledby: "gen-grocery-heading",
            focus_selector: "#open-grocery-builder",
            on_dismiss: move |_| on_close.call(()),
            div {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                div { class: "meal-modal__head",
                    h2 { id: "gen-grocery-heading", "Choose days to shop for" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Quick presets" }
                    div { class: "meal-pill-group",
                        button {
                            r#type: "button",
                            class: "meal-pill",
                            aria_pressed: is_full,
                            onclick: move |_| selected_days.set(vec![1, 2, 3, 4, 5, 6, 7]),
                            "Full week"
                        }
                        button {
                            r#type: "button",
                            class: "meal-pill",
                            aria_pressed: is_first_half,
                            onclick: move |_| selected_days.set(vec![1, 2, 3]),
                            "Mon–Wed"
                        }
                        button {
                            r#type: "button",
                            class: "meal-pill",
                            aria_pressed: is_second_half,
                            onclick: move |_| selected_days.set(vec![4, 5, 6, 7]),
                            "Thu–Sun"
                        }
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Days" }
                    div { class: "meal-pill-group",
                        for d in 1_u8..=7_u8 {
                            {
                                let active = days.contains(&d);
                                rsx! {
                                    button {
                                        key: "{d}",
                                        r#type: "button",
                                        class: "meal-pill",
                                        aria_pressed: active,
                                        onclick: move |_| {
                                            let mut list = selected_days.write();
                                            if let Some(pos) = list.iter().position(|x| *x == d) {
                                                list.remove(pos);
                                            } else {
                                                list.push(d);
                                                list.sort_unstable();
                                            }
                                        },
                                        "{DAY_SHORT_NAMES[(d - 1) as usize]}"
                                    }
                                }
                            }
                        }
                    }
                }
                div { class: "meal-handoff-preview",
                    small { class: "meal-modal__label",
                        "{summary.sources.len()} "
                        if summary.sources.len() == 1 { "recipe" } else { "recipes" }
                        if summary.skipped_unavailable > 0 {
                            " · {summary.skipped_unavailable} unavailable skipped"
                        }
                    }
                    if summary.exceeds_max_recipes {
                        p { role: "alert", class: "meal-plan-banner meal-plan-banner--error",
                            "A grocery list supports up to {MAX_RECIPES} distinct recipes. Narrow your days, or only the first {MAX_RECIPES} distinct recipes will be loaded into the builder."
                        }
                    }
                    if summary.sources.is_empty() {
                        p { class: "meal-modal__sub", "No available meals in the selected days." }
                    } else {
                        for src in &summary.sources {
                            div { key: "{src.recipe_id}-{src.version_number}", class: "meal-handoff-preview__row",
                                span { "{src.title} (v{src.version_number})" }
                                strong {
                                    if let Some(serv) = src.target_servings {
                                        "{serv} serv"
                                    } else {
                                        "{src.batch_count.unwrap_or(1)}×"
                                    }
                                    if src.meal_count > 1 {
                                        " · {src.meal_count} meals"
                                    }
                                }
                            }
                        }
                    }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        id: "open-grocery-builder",
                        class: "btn btn-primary",
                        r#type: "button",
                        disabled: summary.sources.is_empty(),
                        onclick: move |_| {
                            let week = week_start.format("%Y-%m-%d").to_string();
                            let encoded = encode_days(&selected_days());
                            on_close.call(());
                            navigator.push(Route::GroceryListFromMealPlan {
                                week,
                                days: Some(encoded),
                            });
                        },
                        "Open in grocery builder →"
                    }
                }
            }
        }
    }
}

/// Reusable Quick-Add modal invoked from Recipe Detail and Recipe Version Detail pages.
#[component]
pub fn QuickAddMealPlanModal(
    recipe_id: Uuid,
    recipe_title: String,
    version_number: Option<i32>,
    base_servings: Option<i32>,
    initial_servings: Option<i32>,
    initial_batches: Option<i16>,
    from_scaler: bool,
    on_close: EventHandler<()>,
    on_added: EventHandler<(String, String)>,
) -> Element {
    let account = use_form_account();
    let today = local_today();
    let mut week_str = use_signal(|| week_start_for(today).format("%Y-%m-%d").to_string());
    let mut day = use_signal(|| today.weekday().number_from_monday() as u8);
    let mut slot_id = use_signal(|| None::<i64>);
    let is_scaled = base_servings.is_some_and(|s| s > 0);
    let mut amount_str = use_signal(|| {
        if is_scaled {
            initial_servings
                .or(base_servings)
                .unwrap_or(1)
                .clamp(1, MAX_SERVINGS)
                .to_string()
        } else {
            initial_batches
                .unwrap_or(1)
                .clamp(1, MAX_BATCH_COUNT)
                .to_string()
        }
    });
    let mut saving = use_signal(|| false);
    let mut error = use_signal(|| None::<String>);

    let slots_res = use_resource(move || {
        let owner = account();
        async move { get_meal_plan_slots(owner).await }
    });

    use_effect(move || {
        if slot_id().is_none() {
            if let Some(Ok(slots)) = slots_res.read().as_ref() {
                let preferred = slots
                    .iter()
                    .find(|s| s.name.eq_ignore_ascii_case("dinner"))
                    .or_else(|| slots.first())
                    .map(|s| s.id);
                if preferred.is_some() {
                    slot_id.set(preferred);
                }
            }
        }
    });

    let title_for_submit = recipe_title.clone();
    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let Some(ws) = parse_week_param(Some(&week_str())) else {
            error.set(Some("Choose a valid week.".into()));
            return;
        };
        let Some(chosen_slot) = slot_id() else {
            error.set(Some("Choose a meal slot.".into()));
            return;
        };
        let (target_servings, batch_count) = if is_scaled {
            let v = amount_str().trim().parse::<i32>().ok();
            if v.is_none_or(|x| !(1..=MAX_SERVINGS).contains(&x)) {
                error.set(Some("Servings must be between 1 and 10,000.".into()));
                return;
            }
            (v, None)
        } else {
            let v = amount_str().trim().parse::<i16>().ok();
            if v.is_none_or(|x| !(1..=MAX_BATCH_COUNT).contains(&x)) {
                error.set(Some("Batch count must be between 1 and 100.".into()));
                return;
            }
            (None, v)
        };

        saving.set(true);
        error.set(None);
        let title_for_submit = title_for_submit.clone();
        spawn(async move {
            match add_meal_plan_entry(
                account(),
                AddEntryRequest {
                    week_start: ws,
                    day_of_week: day(),
                    slot_id: chosen_slot,
                    recipe_id,
                    version_number,
                    target_servings,
                    batch_count,
                },
            )
            .await
            {
                Ok(entry) => on_added.call((
                    ws.format("%Y-%m-%d").to_string(),
                    format!(
                        "Added {title_for_submit} (v{}) to {} {}.",
                        entry.version_number,
                        DAY_SHORT_NAMES[(day() - 1) as usize],
                        format_week_range(ws)
                    ),
                )),
                Err(err) => error.set(Some(friendly_error(&err))),
            }
            saving.set(false);
        });
    };

    rsx! {
        SharedModal {
            aria_labelledby: "quick-add-meal-heading",
            focus_selector: "#quick-add-week",
            pending: saving(),
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "meal-modal__head",
                    h2 { id: "quick-add-meal-heading", "Add to meal plan" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                p { class: "meal-modal__sub",
                    "{recipe_title}"
                    if let Some(v) = version_number {
                        " · Pinning Version {v}"
                    }
                }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "quick-add-week", "Week" }
                    input {
                        id: "quick-add-week",
                        class: "neumo-inset input",
                        r#type: "date",
                        value: "{week_str}",
                        oninput: move |e| week_str.set(e.value()),
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Day" }
                    div { class: "meal-pill-group",
                        for d in 1_u8..=7_u8 {
                            button {
                                key: "{d}",
                                r#type: "button",
                                class: "meal-pill",
                                aria_pressed: day() == d,
                                onclick: move |_| day.set(d),
                                "{DAY_SHORT_NAMES[(d - 1) as usize]}"
                            }
                        }
                    }
                }
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Meal slot" }
                    match slots_res.read().as_ref() {
                        None => rsx! { p { role: "status", "Loading slots…" } },
                        Some(Err(err)) => rsx! { p { role: "alert", "{friendly_error(err)}" } },
                        Some(Ok(slots)) => rsx! {
                            div { class: "meal-pill-group",
                                for s in slots {
                                    {
                                        let sid = s.id;
                                        rsx! {
                                            button {
                                                key: "{sid}",
                                                r#type: "button",
                                                class: "meal-pill",
                                                aria_pressed: slot_id() == Some(sid),
                                                onclick: move |_| slot_id.set(Some(sid)),
                                                "{s.name}"
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "quick-add-amount",
                        if is_scaled { "Servings" } else { "Batches" }
                    }
                    input {
                        id: "quick-add-amount",
                        class: "neumo-inset input",
                        r#type: "number",
                        min: 1,
                        max: if is_scaled { MAX_SERVINGS } else { i32::from(MAX_BATCH_COUNT) },
                        value: "{amount_str}",
                        oninput: move |e| amount_str.set(e.value()),
                    }
                    if from_scaler {
                        small { class: "meal-modal__sub", "Inherited from recipe scaler" }
                    }
                }
                if let Some(msg) = error() {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: saving(),
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: saving() || slot_id().is_none(),
                        if saving() { "Adding…" } else { "Add to plan" }
                    }
                }
            }
        }
    }
}
