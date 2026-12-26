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

fn run_entry_mutation(
    mut busy: Signal<bool>,
    mut revision: Signal<u64>,
    mut banner: Signal<Option<(bool, String)>>,
    success_msg: Option<&'static str>,
    fut: impl std::future::Future<Output = Result<(), ServerFnError>> + 'static,
) {
    busy.set(true);
    spawn(async move {
        match fut.await {
            Ok(()) => {
                if let Some(msg) = success_msg {
                    banner.set(Some((false, msg.into())));
                }
                revision += 1;
            }
            Err(err) => banner.set(Some((true, friendly_error(&err)))),
        }
        busy.set(false);
    });
}

fn parse_meal_amount(raw: &str, is_scaled: bool) -> Result<(Option<i32>, Option<i16>), String> {
    if is_scaled {
        raw.trim()
            .parse::<i32>()
            .ok()
            .filter(|v| (1..=MAX_SERVINGS).contains(v))
            .map(|v| (Some(v), None))
            .ok_or_else(|| "Servings must be between 1 and 10,000.".into())
    } else {
        raw.trim()
            .parse::<i16>()
            .ok()
            .filter(|v| (1..=MAX_BATCH_COUNT).contains(v))
            .map(|v| (None, Some(v)))
            .ok_or_else(|| format!("Batch count must be between 1 and {MAX_BATCH_COUNT}."))
    }
}

#[component]
fn MealModalForm(
    heading_id: &'static str,
    #[props(into)] title: String,
    focus_selector: &'static str,
    pending: bool,
    error: Option<String>,
    #[props(into)] submit_label: String,
    #[props(default = false)] submit_disabled: bool,
    #[props(default)] submit_id: Option<&'static str>,
    on_close: EventHandler<()>,
    on_submit: EventHandler<FormEvent>,
    children: Element,
) -> Element {
    rsx! {
        SharedModal {
            aria_labelledby: heading_id,
            focus_selector,
            pending,
            on_dismiss: move |_| on_close.call(()),
            form {
                class: "meal-modal",
                onclick: move |e| e.stop_propagation(),
                onsubmit: move |evt| on_submit.call(evt),
                div { class: "meal-modal__head",
                    h2 { id: heading_id, "{title}" }
                    button {
                        class: "meal-icon-btn",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: pending,
                        onclick: move |_| on_close.call(()),
                        "✕"
                    }
                }
                {children}
                if let Some(msg) = error {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                }
                div { class: "meal-modal__footer",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: pending,
                        onclick: move |_| on_close.call(()),
                        "Cancel"
                    }
                    button {
                        id: submit_id.unwrap_or(""),
                        class: "btn btn-primary",
                        r#type: "submit",
                        disabled: pending || submit_disabled,
                        "{submit_label}"
                    }
                }
            }
        }
    }
}

#[derive(Clone, PartialEq)]
enum ActiveModal {
    Add {
        week_start: NaiveDate,
        day: u8,
        slot_id: i64,
        slot_name: String,
        slots: Option<Vec<MealSlot>>,
    },
    Move {
        entry: MealPlanEntry,
        duplicate: bool,
    },
    CustomizeSlots,
    CopyWeek,
    GenerateGrocery,
    GenerateGroceryRange {
        default_start: NaiveDate,
        default_end: NaiveDate,
    },
}

#[derive(Clone, PartialEq)]
enum CalendarPayload {
    Week(WeekPlan),
    Month(MonthPlan),
    Overview(CalendarRangeOverview),
}

fn period_title(view: CalendarView, anchor: NaiveDate) -> String {
    match view {
        CalendarView::Week => format_week_range(week_start_for(anchor)),
        CalendarView::Month => format!(
            "{} {}",
            MONTH_NAMES[(anchor.month() - 1) as usize],
            anchor.year()
        ),
        CalendarView::Quarter => {
            let q_idx = (anchor.month() - 1) / 3;
            let start_m = (q_idx * 3) as usize;
            format!(
                "Q{} {} · {} – {}",
                q_idx + 1,
                anchor.year(),
                MONTH_SHORT_NAMES[start_m],
                MONTH_SHORT_NAMES[start_m + 2]
            )
        }
        CalendarView::Year => anchor.year().to_string(),
    }
}

fn default_grocery_range(view: CalendarView, anchor: NaiveDate) -> (NaiveDate, NaiveDate) {
    match view {
        CalendarView::Week => {
            let ws = week_start_for(anchor);
            (ws, ws + Duration::days(6))
        }
        CalendarView::Month | CalendarView::Year => {
            let s = month_start(anchor.year(), anchor.month()).unwrap_or(anchor);
            let e = month_end(anchor.year(), anchor.month()).unwrap_or(anchor);
            (s, e)
        }
        CalendarView::Quarter => {
            let s = quarter_start(anchor);
            let e = quarter_end(anchor);
            // Clamp default range to MAX_GROCERY_RANGE_DAYS (inclusive).
            let max_end = s + Duration::days(MAX_GROCERY_RANGE_DAYS - 1);
            (s, e.min(max_end))
        }
    }
}

fn payload_matches_request(
    view: CalendarView,
    anchor: NaiveDate,
    payload: &CalendarPayload,
) -> bool {
    match (view, payload) {
        (CalendarView::Week, CalendarPayload::Week(p)) => p.week_start == week_start_for(anchor),
        (CalendarView::Month, CalendarPayload::Month(p)) => {
            p.year == anchor.year() && p.month == anchor.month()
        }
        (CalendarView::Quarter, CalendarPayload::Overview(o)) => {
            o.start == quarter_start(anchor) && o.end == quarter_end(anchor)
        }
        (CalendarView::Year, CalendarPayload::Overview(o)) => {
            o.start == year_start(anchor) && o.end == year_end(anchor)
        }
        _ => false,
    }
}

#[component]
pub fn MealPlan(week: Option<String>, view: Option<String>, date: Option<String>) -> Element {
    let navigator = use_navigator();
    let account = use_form_account();

    // Resolve default date client-side so browser local timezone is respected without SSR mismatch.
    let mut local_default = use_signal(|| None::<NaiveDate>);
    use_effect(move || {
        if local_default().is_none() {
            local_default.set(Some(local_today()));
        }
    });

    let active_view = CalendarView::parse(view.as_deref());
    let parsed_anchor =
        parse_date_param(date.as_deref()).or_else(|| parse_week_param(week.as_deref()));
    let active_anchor = parsed_anchor.or(local_default());
    let today = local_default();

    let mut revision = use_signal(|| 0_u64);
    let mut modal = use_signal(|| None::<ActiveModal>);
    let mut banner = use_signal(|| None::<(bool, String)>);
    let busy = use_signal(|| false);
    let mut dragging = use_signal(|| None::<i64>);
    let mut drop_target = use_signal(|| None::<(u8, i64)>);

    let calendar_data = use_resource(use_reactive(
        (&active_view, &parsed_anchor),
        move |(view, parsed)| {
            let owner = account();
            let target = parsed.or(local_default());
            let _rev = revision();
            async move {
                let Some(anchor) = target else {
                    return Ok(None);
                };
                match view {
                    CalendarView::Week => get_meal_plan_week(owner, week_start_for(anchor))
                        .await
                        .map(|p| Some(CalendarPayload::Week(p))),
                    CalendarView::Month => {
                        get_meal_plan_month(owner, anchor.year(), anchor.month())
                            .await
                            .map(|p| Some(CalendarPayload::Month(p)))
                    }
                    CalendarView::Quarter => {
                        get_meal_plan_overview(owner, quarter_start(anchor), quarter_end(anchor))
                            .await
                            .map(|p| Some(CalendarPayload::Overview(p)))
                    }
                    CalendarView::Year => {
                        get_meal_plan_overview(owner, year_start(anchor), year_end(anchor))
                            .await
                            .map(|p| Some(CalendarPayload::Overview(p)))
                    }
                }
            }
        },
    ));

    let slots_fallback = use_resource(use_reactive((&active_view,), move |(view,)| {
        let owner = account();
        let _rev = revision();
        let need_slots = matches!(view, CalendarView::Quarter | CalendarView::Year)
            && matches!(modal(), Some(ActiveModal::CustomizeSlots));
        async move {
            if need_slots {
                get_meal_plan_slots(owner).await.map(Some)
            } else {
                Ok(None)
            }
        }
    }));

    use_effect(use_reactive((&active_view,), move |_| {
        modal.set(None);
        dragging.set(None);
        drop_target.set(None);
    }));

    let mut go_calendar = move |target_view: CalendarView, target_date: NaiveDate| {
        banner.set(None);
        modal.set(None);
        dragging.set(None);
        drop_target.set(None);
        match target_view {
            CalendarView::Week => {
                let normalized = week_start_for(target_date);
                navigator.push(Route::MealPlan {
                    week: Some(normalized.format("%Y-%m-%d").to_string()),
                    view: None,
                    date: None,
                });
            }
            CalendarView::Month | CalendarView::Quarter | CalendarView::Year => {
                navigator.push(Route::MealPlan {
                    week: None,
                    view: Some(target_view.as_str().to_string()),
                    date: Some(target_date.format("%Y-%m-%d").to_string()),
                });
            }
        }
    };

    let Some(anchor) = active_anchor else {
        return rsx! {
            section { class: "container meal-plan-page",
                p { role: "status", "Loading meal plan…" }
            }
        };
    };

    let week_start = week_start_for(anchor);
    let today_date = today.unwrap_or(anchor);
    let (prev_target, next_target, today_label) = match active_view {
        CalendarView::Week => (
            week_start - Duration::days(7),
            week_start + Duration::days(7),
            "This week",
        ),
        CalendarView::Month => (
            shift_months(anchor, -1),
            shift_months(anchor, 1),
            "This month",
        ),
        CalendarView::Quarter => (
            shift_months(quarter_start(anchor), -3),
            shift_months(quarter_start(anchor), 3),
            "This quarter",
        ),
        CalendarView::Year => (
            shift_months(year_start(anchor), -12),
            shift_months(year_start(anchor), 12),
            "This year",
        ),
    };

    let data_read = calendar_data.read();
    let payload_opt = match data_read.as_ref() {
        Some(Ok(Some(payload))) if payload_matches_request(active_view, anchor, payload) => {
            Some(payload.clone())
        }
        _ => None,
    };
    let active_slots_opt: Option<Vec<MealSlot>> = match &payload_opt {
        Some(CalendarPayload::Week(p)) => {
            Some(p.slots.iter().filter(|s| !s.archived).cloned().collect())
        }
        Some(CalendarPayload::Month(p)) => {
            Some(p.slots.iter().filter(|s| !s.archived).cloned().collect())
        }
        _ => match slots_fallback.read().as_ref() {
            Some(Ok(Some(slots))) => Some(slots.clone()),
            _ => None,
        },
    };

    rsx! {
        section { class: "container meal-plan-page", aria_label: "Meal plan",
            div { class: "meal-plan-toolbar",
                div { class: "meal-plan-view-switch", role: "group", aria_label: "Calendar view",
                    for v in [
                        CalendarView::Week,
                        CalendarView::Month,
                        CalendarView::Quarter,
                        CalendarView::Year,
                    ] {
                        button {
                            key: "{v.as_str()}",
                            r#type: "button",
                            class: "meal-view-tab",
                            aria_pressed: active_view == v,
                            onclick: move |_| go_calendar(v, anchor),
                            "{v.label()}"
                        }
                    }
                }
                div { class: "meal-plan-nav",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_calendar(active_view, prev_target),
                        "← Prev"
                    }
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_calendar(active_view, today_date),
                        "{today_label}"
                    }
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        onclick: move |_| go_calendar(active_view, next_target),
                        "Next →"
                    }
                    h1 { class: "meal-plan-range", "{period_title(active_view, anchor)}" }
                    input {
                        class: "neumo-inset input meal-plan-date-jump",
                        r#type: "date",
                        aria_label: "Jump to date",
                        value: "{anchor.format(\"%Y-%m-%d\")}",
                        onchange: move |e| {
                            if let Some(d) = parse_date_param(Some(&e.value())) {
                                go_calendar(active_view, d);
                            }
                        },
                    }
                }
                div { class: "meal-plan-actions",
                    button {
                        class: "btn btn-secondary",
                        r#type: "button",
                        disabled: busy()
                            || (!matches!(active_view, CalendarView::Quarter | CalendarView::Year)
                                && payload_opt.is_none()),
                        onclick: move |_| modal.set(Some(ActiveModal::CustomizeSlots)),
                        "Customize slots"
                    }
                    if active_view == CalendarView::Week {
                        button {
                            class: "btn btn-secondary",
                            r#type: "button",
                            disabled: busy() || payload_opt.is_none(),
                            onclick: move |_| modal.set(Some(ActiveModal::CopyWeek)),
                            "Copy week"
                        }
                    }
                    button {
                        class: "btn btn-primary",
                        r#type: "button",
                        disabled: busy() || payload_opt.is_none(),
                        onclick: move |_| {
                            if active_view == CalendarView::Week {
                                modal.set(Some(ActiveModal::GenerateGrocery));
                            } else {
                                let (default_start, default_end) =
                                    default_grocery_range(active_view, anchor);
                                modal.set(Some(ActiveModal::GenerateGroceryRange {
                                    default_start,
                                    default_end,
                                }));
                            }
                        },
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

            match data_read.as_ref() {
                None | Some(Ok(None)) => rsx! {
                    p { role: "status", "Loading meal plan…" }
                },
                Some(Ok(Some(payload))) if !payload_matches_request(active_view, anchor, payload) => {
                    rsx! {
                        p { role: "status", "Loading meal plan…" }
                    }
                }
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
                Some(Ok(Some(CalendarPayload::Week(plan)))) => {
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
                                                                    run_entry_mutation(
                                                                        busy,
                                                                        revision,
                                                                        banner,
                                                                        None,
                                                                        update_meal_plan_entry(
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
                                                                        ),
                                                                    );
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
                                                                        run_entry_mutation(
                                                                            busy,
                                                                            revision,
                                                                            banner,
                                                                            None,
                                                                            update_meal_plan_entry(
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
                                                                            ),
                                                                        );
                                                                    },
                                                                    on_reorder: move |(id, new_pos): (i64, i32)| {
                                                                        run_entry_mutation(
                                                                            busy,
                                                                            revision,
                                                                            banner,
                                                                            None,
                                                                            update_meal_plan_entry(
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
                                                                            ),
                                                                        );
                                                                    },
                                                                    on_update_version: move |id: i64| {
                                                                        run_entry_mutation(
                                                                            busy,
                                                                            revision,
                                                                            banner,
                                                                            Some("Updated meal to latest recipe version."),
                                                                            update_meal_plan_entry_version(account(), id),
                                                                        );
                                                                    },
                                                                    on_open_move: move |(e, dup)| modal.set(Some(ActiveModal::Move { entry: e, duplicate: dup })),
                                                                    on_remove: move |id: i64| {
                                                                        run_entry_mutation(
                                                                            busy,
                                                                            revision,
                                                                            banner,
                                                                            None,
                                                                            remove_meal_plan_entry(account(), id),
                                                                        );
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
                                                                                week_start,
                                                                                day,
                                                                                slot_id,
                                                                                slot_name: slot_name.clone(),
                                                                                slots: None,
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
                    }
                }
                Some(Ok(Some(CalendarPayload::Month(month_plan)))) => {
                    let active_slots = active_slots_opt.clone().unwrap_or_default();
                    let default_slot = active_slots.first().cloned();
                    rsx! {
                        MonthCalendarView {
                            month_plan: month_plan.clone(),
                            today,
                            busy: busy(),
                            on_open_week: move |d: NaiveDate| go_calendar(CalendarView::Week, d),
                            on_quick_add: {
                                let default_slot = default_slot.clone();
                                let slots_for_add = active_slots.clone();
                                move |d: NaiveDate| {
                                    if let Some(slot) = &default_slot {
                                        modal.set(Some(ActiveModal::Add {
                                            week_start: week_start_for(d),
                                            day: d.weekday().number_from_monday() as u8,
                                            slot_id: slot.id,
                                            slot_name: slot.name.clone(),
                                            slots: Some(slots_for_add.clone()),
                                        }));
                                    }
                                }
                            },
                            on_open_entry: move |entry: MealPlanEntry| {
                                modal.set(Some(ActiveModal::Move {
                                    entry,
                                    duplicate: false,
                                }));
                            },
                            on_drop_to_date: {
                                let active_ids: std::collections::HashSet<i64> =
                                    active_slots.iter().map(|s| s.id).collect();
                                let fallback_slot = default_slot.as_ref().map(|s| s.id);
                                move |(entry_id, entry_slot_id, target_date): (i64, i64, NaiveDate)| {
                                    if busy() {
                                        return;
                                    }
                                    let target_slot = if active_ids.contains(&entry_slot_id) {
                                        Some(entry_slot_id)
                                    } else {
                                        fallback_slot
                                    };
                                    run_entry_mutation(
                                        busy,
                                        revision,
                                        banner,
                                        None,
                                        update_meal_plan_entry(
                                            account(),
                                            UpdateEntryRequest {
                                                entry_id,
                                                week_start: Some(week_start_for(target_date)),
                                                day_of_week: Some(
                                                    target_date.weekday().number_from_monday()
                                                        as u8,
                                                ),
                                                slot_id: target_slot,
                                                position: None,
                                                target_servings: None,
                                                batch_count: None,
                                            },
                                        ),
                                    );
                                }
                            },
                        }
                    }
                }
                Some(Ok(Some(CalendarPayload::Overview(overview)))) => rsx! {
                    MultiMonthOverview {
                        view: active_view,
                        overview: overview.clone(),
                        today,
                        on_open_month: move |d: NaiveDate| go_calendar(CalendarView::Month, d),
                        on_open_week: move |d: NaiveDate| go_calendar(CalendarView::Week, d),
                    }
                },
            }

            match modal() {
                Some(ActiveModal::Add {
                    week_start: add_ws,
                    day,
                    slot_id,
                    slot_name,
                    slots,
                }) => rsx! {
                    AddMealModal {
                        week_start: add_ws,
                        day,
                        slot_id,
                        slot_name,
                        slots,
                        on_close: move |_| modal.set(None),
                        on_added: move |title: String| {
                            modal.set(None);
                            banner.set(Some((false, format!("Added {title} to your meal plan."))));
                            revision += 1;
                        },
                    }
                },
                Some(ActiveModal::Move { entry, duplicate }) => {
                    if let Some(slots) = active_slots_opt.clone() {
                        rsx! {
                            MoveEntryModal {
                                entry,
                                duplicate,
                                slots,
                                on_close: move |_| modal.set(None),
                                on_saved: move |msg: String| {
                                    modal.set(None);
                                    banner.set(Some((false, msg)));
                                    revision += 1;
                                },
                            }
                        }
                    } else {
                        rsx! {}
                    }
                }
                Some(ActiveModal::CustomizeSlots) => {
                    if let Some(slots) = active_slots_opt.clone() {
                        rsx! {
                            CustomizeSlotsModal {
                                slots,
                                on_close: move |_| modal.set(None),
                                on_saved: move |_| {
                                    modal.set(None);
                                    banner.set(Some((false, "Saved meal slots.".into())));
                                    revision += 1;
                                },
                            }
                        }
                    } else {
                        let fallback_err = match slots_fallback.read().as_ref() {
                            Some(Err(err)) => Some(friendly_error(err)),
                            _ => None,
                        };
                        rsx! {
                            SharedModal {
                                aria_labelledby: "customize-slots-loading-heading",
                                focus_selector: "#customize-slots-close",
                                pending: false,
                                on_dismiss: move |_| modal.set(None),
                                div {
                                    class: "meal-modal",
                                    onclick: move |e| e.stop_propagation(),
                                    div { class: "meal-modal__head",
                                        h2 { id: "customize-slots-loading-heading", "Customize meal slots" }
                                        button {
                                            id: "customize-slots-close",
                                            class: "meal-icon-btn",
                                            r#type: "button",
                                            aria_label: "Close",
                                            onclick: move |_| modal.set(None),
                                            "✕"
                                        }
                                    }
                                    if let Some(msg) = fallback_err {
                                        p { role: "alert", class: "meal-plan-banner meal-plan-banner--error", "{msg}" }
                                        div { class: "meal-modal__footer",
                                            button {
                                                class: "btn btn-secondary",
                                                r#type: "button",
                                                onclick: move |_| modal.set(None),
                                                "Close"
                                            }
                                            button {
                                                class: "btn btn-primary",
                                                r#type: "button",
                                                onclick: move |_| revision += 1,
                                                "Retry"
                                            }
                                        }
                                    } else {
                                        p { role: "status", "Loading meal slots…" }
                                    }
                                }
                            }
                        }
                    }
                }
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
                Some(ActiveModal::GenerateGrocery) => {
                    if let Some(CalendarPayload::Week(plan)) = payload_opt.clone() {
                        rsx! {
                            GenerateGroceryModal {
                                week_start,
                                entries: plan.entries,
                                on_close: move |_| modal.set(None),
                                on_switch_to_range: move |_| {
                                    let (default_start, default_end) =
                                        default_grocery_range(CalendarView::Week, anchor);
                                    modal.set(Some(ActiveModal::GenerateGroceryRange {
                                        default_start,
                                        default_end,
                                    }));
                                },
                            }
                        }
                    } else {
                        rsx! {}
                    }
                }
                Some(ActiveModal::GenerateGroceryRange {
                    default_start,
                    default_end,
                }) => rsx! {
                    GenerateGroceryRangeModal {
                        default_start,
                        default_end,
                        today: today_date,
                        on_close: move |_| modal.set(None),
                    }
                },
                None => rsx! {},
            }
        }
    }
}

#[component]
fn MonthCalendarView(
    month_plan: MonthPlan,
    today: Option<NaiveDate>,
    busy: bool,
    on_open_week: EventHandler<NaiveDate>,
    on_quick_add: EventHandler<NaiveDate>,
    on_open_entry: EventHandler<MealPlanEntry>,
    on_drop_to_date: EventHandler<(i64, i64, NaiveDate)>,
) -> Element {
    let mut dragging = use_signal(|| None::<(i64, i64, NaiveDate)>);
    let mut drop_date = use_signal(|| None::<NaiveDate>);

    let mut by_date: std::collections::HashMap<NaiveDate, Vec<MealPlanEntry>> =
        std::collections::HashMap::new();
    for entry in &month_plan.entries {
        let d = entry_date(entry.week_start, entry.day_of_week);
        by_date.entry(d).or_default().push(entry.clone());
    }

    let mut dates = Vec::new();
    let mut cursor = month_plan.grid_start;
    while cursor <= month_plan.grid_end {
        dates.push(cursor);
        cursor += Duration::days(1);
    }

    rsx! {
        div { class: "meal-month-wrap",
            div { class: "meal-month-weekdays", aria_hidden: "true",
                for day_name in DAY_SHORT_NAMES {
                    span { key: "{day_name}", "{day_name}" }
                }
            }
            div { class: "meal-month-grid",
                for cell_date in dates {
                    {
                        let in_month = cell_date.month() == month_plan.month
                            && cell_date.year() == month_plan.year;
                        let is_today = today == Some(cell_date);
                        let is_drop = drop_date() == Some(cell_date);
                        let entries = by_date.get(&cell_date).cloned().unwrap_or_default();
                        let total = entries.len();
                        let cell_class = format!(
                            "meal-month-cell{}{}{}",
                            if in_month { "" } else { " meal-month-cell--outside" },
                            if is_today { " meal-month-cell--today" } else { "" },
                            if is_drop { " meal-month-cell--drop-active" } else { "" },
                        );
                        rsx! {
                            div {
                                key: "{cell_date}",
                                class: "{cell_class}",
                                ondragover: move |evt| {
                                    if dragging().is_some() {
                                        evt.prevent_default();
                                        if drop_date() != Some(cell_date) {
                                            drop_date.set(Some(cell_date));
                                        }
                                    }
                                },
                                ondragleave: move |_| {
                                    if drop_date() == Some(cell_date) {
                                        drop_date.set(None);
                                    }
                                },
                                ondrop: move |evt| {
                                    evt.prevent_default();
                                    drop_date.set(None);
                                    if let Some((entry_id, slot_id, origin_date)) = dragging.take() {
                                        if origin_date != cell_date {
                                            on_drop_to_date.call((entry_id, slot_id, cell_date));
                                        }
                                    }
                                },
                                div { class: "meal-month-cell__head",
                                    button {
                                        r#type: "button",
                                        class: "meal-month-day-btn",
                                        title: "Open week containing {cell_date.format(\"%b %-d, %Y\")}",
                                        aria_label: "Open week containing {cell_date.format(\"%A, %b %-d, %Y\")}",
                                        aria_current: if is_today { Some("date") } else { None },
                                        onclick: move |_| on_open_week.call(cell_date),
                                        span { class: "meal-month-day-weekday",
                                            "{DAY_SHORT_NAMES[cell_date.weekday().num_days_from_monday() as usize]}"
                                        }
                                        span { "{cell_date.day()}" }
                                        if is_today {
                                            span { class: "meal-day__today-pill", "Today" }
                                        }
                                    }
                                    button {
                                        r#type: "button",
                                        class: "meal-icon-btn meal-month-add-btn",
                                        aria_label: "Add meal on {cell_date.format(\"%b %-d\")}",
                                        disabled: busy,
                                        onclick: move |_| on_quick_add.call(cell_date),
                                        "+"
                                    }
                                }
                                div { class: "meal-month-cell__pills",
                                    for entry in entries.iter().take(3) {
                                        {
                                            let e_click = entry.clone();
                                            let eid = entry.id;
                                            let eslot = entry.slot_id;
                                            let unavailable = !entry.is_available();
                                            let has_update = entry.newer_version().is_some();
                                            let pill_aria = format!(
                                                "{} (v{}){}{}",
                                                entry.recipe_title,
                                                entry.version_number,
                                                if unavailable { ", unavailable" } else { "" },
                                                if has_update { ", newer version available" } else { "" },
                                            );
                                            rsx! {
                                                button {
                                                    key: "{eid}",
                                                    r#type: "button",
                                                    draggable: !busy,
                                                    class: if unavailable {
                                                        "meal-month-pill meal-month-pill--unavailable"
                                                    } else {
                                                        "meal-month-pill"
                                                    },
                                                    title: "{pill_aria}",
                                                    aria_label: "{pill_aria}",
                                                    ondragstart: move |_| {
                                                        dragging.set(Some((eid, eslot, cell_date)));
                                                    },
                                                    ondragend: move |_| {
                                                        dragging.set(None);
                                                        drop_date.set(None);
                                                    },
                                                    onclick: move |_| on_open_entry.call(e_click.clone()),
                                                    span { class: "meal-month-pill__title", "{entry.recipe_title}" }
                                                    if has_update {
                                                        span {
                                                            class: "meal-month-pill__dot",
                                                            aria_hidden: "true",
                                                            title: "Newer version available",
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                    }
                                    if total > 3 {
                                        button {
                                            r#type: "button",
                                            class: "meal-month-more",
                                            onclick: move |_| on_open_week.call(cell_date),
                                            "+{total - 3} more"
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

#[component]
fn MultiMonthOverview(
    view: CalendarView,
    overview: CalendarRangeOverview,
    today: Option<NaiveDate>,
    on_open_month: EventHandler<NaiveDate>,
    on_open_week: EventHandler<NaiveDate>,
) -> Element {
    let mut by_date: std::collections::HashMap<NaiveDate, &CalendarDaySummary> =
        std::collections::HashMap::with_capacity(overview.days.len());
    let mut month_totals: std::collections::HashMap<(i32, u32), u32> =
        std::collections::HashMap::new();
    for day in &overview.days {
        by_date.insert(day.date, day);
        *month_totals
            .entry((day.date.year(), day.date.month()))
            .or_insert(0) += u32::from(day.meal_count);
    }

    let mut months: Vec<(i32, u32)> = Vec::new();
    let mut cursor =
        month_start(overview.start.year(), overview.start.month()).unwrap_or(overview.start);
    while cursor <= overview.end {
        months.push((cursor.year(), cursor.month()));
        cursor = shift_months(cursor, 1);
    }

    let grid_class = if view == CalendarView::Quarter {
        "meal-multi-grid meal-multi-grid--quarter"
    } else {
        "meal-multi-grid meal-multi-grid--year"
    };

    rsx! {
        div { class: "meal-overview-wrap",
            div { class: "meal-overview-summary",
                strong {
                    "{overview.total_meals} "
                    if overview.total_meals == 1 { "meal" } else { "meals" }
                    " planned"
                }
                span { class: "meal-overview-hint",
                    "Click any month to open Month view, or any day to jump into its week."
                }
            }
            div { class: "{grid_class}",
                for (year, month) in months {
                    {
                        let first = month_start(year, month).unwrap_or(overview.start);
                        let last = month_end(year, month).unwrap_or(first);
                        let lead_blanks = first.weekday().num_days_from_monday() as usize;
                        let month_total = month_totals.get(&(year, month)).copied().unwrap_or(0);
                        let day_count = last.day();
                        rsx! {
                            article { key: "{year}-{month}", class: "meal-mini-month",
                                button {
                                    r#type: "button",
                                    class: "meal-mini-month__head",
                                    onclick: move |_| on_open_month.call(first),
                                    span { class: "meal-mini-month__title",
                                        "{MONTH_NAMES[(month - 1) as usize]}"
                                        if view == CalendarView::Quarter { " {year}" }
                                    }
                                    if month_total > 0 {
                                        span { class: "meal-mini-month__count",
                                            "{month_total} "
                                            if month_total == 1 { "meal" } else { "meals" }
                                        }
                                    }
                                }
                                div { class: "meal-mini-weekdays", aria_hidden: "true",
                                    for d in ["M", "T", "W", "T", "F", "S", "S"] {
                                        span { "{d}" }
                                    }
                                }
                                div { class: "meal-mini-days",
                                    for blank in 0..lead_blanks {
                                        span { key: "b-{blank}", class: "meal-mini-day meal-mini-day--empty" }
                                    }
                                    for day_num in 1..=day_count {
                                        {
                                            let d = NaiveDate::from_ymd_opt(year, month, day_num).unwrap_or(first);
                                            let summary = by_date.get(&d).copied();
                                            let count = summary.map(|s| s.meal_count).unwrap_or(0);
                                            let is_today = today == Some(d);
                                            let level = match count {
                                                0 => "",
                                                1 => " meal-mini-day--lvl-1",
                                                2..=3 => " meal-mini-day--lvl-2",
                                                _ => " meal-mini-day--lvl-3",
                                            };
                                            let tooltip = match summary {
                                                Some(s) if !s.sample_titles.is_empty() => format!(
                                                    "{} · {} meal{}: {}",
                                                    d.format("%b %-d"),
                                                    s.meal_count,
                                                    if s.meal_count == 1 { "" } else { "s" },
                                                    s.sample_titles.join(", ")
                                                ),
                                                _ => format!("{} · No meals planned", d.format("%b %-d")),
                                            };
                                            rsx! {
                                                button {
                                                    key: "{d}",
                                                    r#type: "button",
                                                    class: format!(
                                                        "meal-mini-day{}{}",
                                                        level,
                                                        if is_today { " meal-mini-day--today" } else { "" }
                                                    ),
                                                    title: "{tooltip}",
                                                    aria_label: "{tooltip}. Open week",
                                                    aria_current: if is_today { Some("date") } else { None },
                                                    onclick: move |_| on_open_week.call(d),
                                                    span { "{day_num}" }
                                                    if count > 0 {
                                                        span { class: "meal-mini-day__dot", aria_hidden: "true" }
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
        }
    }
}

#[component]
fn GenerateGroceryRangeModal(
    default_start: NaiveDate,
    default_end: NaiveDate,
    today: NaiveDate,
    on_close: EventHandler<()>,
) -> Element {
    let navigator = use_navigator();
    let mut start_str = use_signal(|| default_start.format("%Y-%m-%d").to_string());
    let mut end_str = use_signal(|| default_end.format("%Y-%m-%d").to_string());

    let parsed_start = parse_date_param(Some(&start_str()));
    let parsed_end = parse_date_param(Some(&end_str()));
    let range_status: Result<i64, String> = match (parsed_start, parsed_end) {
        (Some(s), Some(e)) => validate_grocery_date_range(s, e),
        _ => Err("Choose start and end dates.".into()),
    };
    let range_invalid = range_status.is_err();

    let mut apply_range = move |s: NaiveDate, e: NaiveDate| {
        start_str.set(s.format("%Y-%m-%d").to_string());
        end_str.set(e.format("%Y-%m-%d").to_string());
    };

    let this_ws = week_start_for(today);
    let this_ms = month_start(today.year(), today.month()).unwrap_or(today);
    let this_me = month_end(today.year(), today.month()).unwrap_or(today);

    rsx! {
        MealModalForm {
            heading_id: "gen-grocery-range-heading",
            title: "Generate grocery list for date range",
            focus_selector: "#grocery-range-start",
            pending: false,
            error: None,
            submit_label: "Open in grocery builder →",
            submit_disabled: range_invalid,
            submit_id: Some("open-grocery-range-builder"),
            on_close,
            on_submit: move |evt: FormEvent| {
                evt.prevent_default();
                let (Some(s), Some(e)) = (
                    parse_date_param(Some(&start_str())),
                    parse_date_param(Some(&end_str())),
                ) else {
                    return;
                };
                if validate_grocery_date_range(s, e).is_err() {
                    return;
                }
                on_close.call(());
                navigator.push(Route::GroceryListFromMealPlanRange {
                    start: s.format("%Y-%m-%d").to_string(),
                    end: e.format("%Y-%m-%d").to_string(),
                });
            },
            p { class: "meal-modal__sub",
                "Combine planned meals across any date range up to {MAX_GROCERY_RANGE_DAYS} days (up to {MAX_RECIPES} distinct recipes per grocery list)."
            }
            div { class: "meal-modal__field",
                span { class: "meal-modal__label", "Quick presets" }
                div { class: "meal-pill-group",
                    button {
                        r#type: "button",
                        class: "meal-pill",
                        onclick: move |_| apply_range(this_ws, this_ws + Duration::days(6)),
                        "This week"
                    }
                    button {
                        r#type: "button",
                        class: "meal-pill",
                        onclick: move |_| apply_range(this_ms, this_me),
                        "This month"
                    }
                    button {
                        r#type: "button",
                        class: "meal-pill",
                        onclick: move |_| apply_range(today, today + Duration::days(13)),
                        "Next 14 days"
                    }
                    button {
                        r#type: "button",
                        class: "meal-pill",
                        onclick: move |_| apply_range(today, today + Duration::days(29)),
                        "Next 30 days"
                    }
                }
            }
            div { class: "meal-range-inputs",
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "grocery-range-start", "Start date" }
                    input {
                        id: "grocery-range-start",
                        class: "neumo-inset input",
                        r#type: "date",
                        value: "{start_str}",
                        oninput: move |e| start_str.set(e.value()),
                    }
                }
                div { class: "meal-modal__field",
                    label { class: "meal-modal__label", r#for: "grocery-range-end", "End date" }
                    input {
                        id: "grocery-range-end",
                        class: "neumo-inset input",
                        r#type: "date",
                        value: "{end_str}",
                        oninput: move |e| end_str.set(e.value()),
                    }
                }
            }
            match range_status {
                Ok(d) => rsx! {
                    p { class: "meal-modal__sub",
                        "{d} "
                        if d == 1 { "day" } else { "days" }
                        " selected."
                    }
                },
                Err(msg) => rsx! {
                    p { role: "alert", class: "meal-plan-banner meal-plan-banner--error",
                        "{msg}"
                    }
                },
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
    #[props(default)] slots: Option<Vec<MealSlot>>,
    on_close: EventHandler<()>,
    on_added: EventHandler<String>,
) -> Element {
    let account = use_form_account();
    let mut selected_slot_id = use_signal(|| slot_id);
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
    let active_slot_name = slots
        .as_ref()
        .and_then(|list| list.iter().find(|s| s.id == selected_slot_id()))
        .map(|s| s.name.clone())
        .unwrap_or_else(|| slot_name.clone());

    let submit = move |evt: FormEvent| {
        evt.prevent_default();
        if saving() {
            return;
        }
        let Some(choice) = selected() else {
            error.set(Some("Choose a recipe to add.".into()));
            return;
        };
        let (target_servings, batch_count) =
            match parse_meal_amount(&amount_input(), choice.servings.is_some_and(|s| s > 0)) {
                Ok(parsed) => parsed,
                Err(msg) => {
                    error.set(Some(msg));
                    return;
                }
            };

        saving.set(true);
        error.set(None);
        let title = choice.title.clone();
        let target_slot_id = selected_slot_id();
        spawn(async move {
            match add_meal_plan_entry(
                account(),
                AddEntryRequest {
                    week_start,
                    day_of_week: day,
                    slot_id: target_slot_id,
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
        MealModalForm {
            heading_id: "add-meal-heading",
            title: "Add meal",
            focus_selector: "#meal-recipe-search",
            pending: saving(),
            error: error(),
            submit_label: if saving() { "Adding…" } else { "Add to plan" },
            submit_disabled: selected().is_none(),
            on_close,
            on_submit: submit,
            p { class: "meal-modal__sub",
                "{DAY_FULL_NAMES[(day - 1) as usize]}, {day_date.format(\"%b %-d\")} · {active_slot_name}"
            }
            if let Some(slot_choices) = slots.as_ref().filter(|list| list.len() > 1) {
                div { class: "meal-modal__field",
                    span { class: "meal-modal__label", "Meal slot" }
                    div { class: "meal-pill-group", role: "group", aria_label: "Meal slot",
                        for s in slot_choices {
                            {
                                let sid = s.id;
                                rsx! {
                                    button {
                                        key: "{sid}",
                                        r#type: "button",
                                        class: "meal-pill",
                                        aria_pressed: selected_slot_id() == sid,
                                        onclick: move |_| selected_slot_id.set(sid),
                                        "{s.name}"
                                    }
                                }
                            }
                        }
                    }
                }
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
        MealModalForm {
            heading_id: "move-meal-heading",
            title: if duplicate { "Duplicate meal" } else { "Move meal" },
            focus_selector: "#move-week-date",
            pending: saving(),
            error: error(),
            submit_label: if saving() {
                "Saving…"
            } else if duplicate {
                "Duplicate"
            } else {
                "Move"
            },
            on_close,
            on_submit: submit,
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
        MealModalForm {
            heading_id: "slots-heading",
            title: "Customize meal slots",
            focus_selector: "#new-slot-name",
            pending: saving(),
            error: error(),
            submit_label: if saving() { "Saving…" } else { "Save slots" },
            on_close,
            on_submit: submit,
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
        MealModalForm {
            heading_id: "copy-week-heading",
            title: "Copy week",
            focus_selector: "#copy-source-week",
            pending: saving(),
            error: error(),
            submit_label: if saving() { "Copying…" } else { "Copy meals" },
            on_close,
            on_submit: submit,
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
        }
    }
}

#[component]
fn GenerateGroceryModal(
    week_start: NaiveDate,
    entries: Vec<MealPlanEntry>,
    on_close: EventHandler<()>,
    on_switch_to_range: EventHandler<()>,
) -> Element {
    let navigator = use_navigator();
    let mut selected_days = use_signal(|| vec![1_u8, 2, 3, 4, 5, 6, 7]);
    let days = selected_days();
    let summary = aggregate_entries_for_grocery(&entries, &days);

    let is_full = days == vec![1, 2, 3, 4, 5, 6, 7];
    let is_first_half = days == vec![1, 2, 3];
    let is_second_half = days == vec![4, 5, 6, 7];

    rsx! {
        MealModalForm {
            heading_id: "gen-grocery-heading",
            title: "Choose days to shop for",
            focus_selector: "#open-grocery-builder",
            pending: false,
            error: None,
            submit_label: "Open in grocery builder →",
            submit_disabled: summary.sources.is_empty(),
            submit_id: Some("open-grocery-builder"),
            on_close,
            on_submit: move |evt: FormEvent| {
                evt.prevent_default();
                let week = week_start.format("%Y-%m-%d").to_string();
                let encoded = encode_days(&selected_days());
                on_close.call(());
                navigator.push(Route::GroceryListFromMealPlan {
                    week,
                    days: Some(encoded),
                });
            },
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
                    button {
                        r#type: "button",
                        class: "meal-pill",
                        onclick: move |_| on_switch_to_range.call(()),
                        "Custom range…"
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
    scale_multiplier: f64,
    on_close: EventHandler<()>,
    on_added: EventHandler<(String, String)>,
) -> Element {
    let account = use_form_account();
    let today = local_today();
    let mut week_str = use_signal(|| week_start_for(today).format("%Y-%m-%d").to_string());
    let mut day = use_signal(|| today.weekday().number_from_monday() as u8);
    let mut slot_id = use_signal(|| None::<i64>);
    let is_scaled = base_servings.is_some_and(|s| s > 0);
    let from_scaler = (scale_multiplier - 1.0).abs() > 1e-4;
    let mut amount_str = use_signal(|| {
        if let Some(base) = base_servings.filter(|s| *s > 0) {
            ((base as f64) * scale_multiplier)
                .round()
                .clamp(1.0, MAX_SERVINGS as f64) as i32
        } else {
            scale_multiplier
                .round()
                .clamp(1.0, f64::from(MAX_BATCH_COUNT)) as i32
        }
        .to_string()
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
        let (target_servings, batch_count) = match parse_meal_amount(&amount_str(), is_scaled) {
            Ok(parsed) => parsed,
            Err(msg) => {
                error.set(Some(msg));
                return;
            }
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
        MealModalForm {
            heading_id: "quick-add-meal-heading",
            title: "Add to meal plan",
            focus_selector: "#quick-add-week",
            pending: saving(),
            error: error(),
            submit_label: if saving() { "Adding…" } else { "Add to plan" },
            submit_disabled: slot_id().is_none(),
            on_close,
            on_submit: submit,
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
        }
    }
}
