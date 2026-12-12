use crate::api::commenting_restrictions::{
    change_restriction, restriction_history, stamp, Action, Restriction, RestrictionKind,
};
use crate::api::moderation::PAGE_SIZE;
use chrono::{DateTime, Duration, NaiveDateTime, Utc};
use dioxus::prelude::*;
use uuid::Uuid;

fn end_time(
    choice: &str,
    custom: &str,
    now: DateTime<Utc>,
) -> Result<Option<DateTime<Utc>>, &'static str> {
    let end = match choice {
        "day" => now + Duration::hours(24),
        "week" => now + Duration::days(7),
        "permanent" => return Ok(None),
        "custom" => NaiveDateTime::parse_from_str(custom, "%Y-%m-%dT%H:%M")
            .map_err(|_| "Choose an end date and time in UTC.")?
            .and_utc(),
        _ => return Err("Choose a duration."),
    };
    if end <= now {
        return Err("Choose an end time in the future.");
    }
    Ok(Some(end))
}

#[component]
pub(super) fn RestrictionPanel(
    actor: Uuid,
    user: Uuid,
    username: String,
    kind: RestrictionKind,
) -> Element {
    let label = kind.label();
    // The first page owns the current decision and the id used for stale-action checks.
    let mut records = use_resource(move || restriction_history(Some(actor), kind, user, 0));
    let mut message = use_signal(String::new);
    rsx! {
        section { class: "neumo-card admin-card", aria_label: "{label} restrictions",
            h2 { "{label} restrictions" }
            if !message.read().is_empty() { p { role: "status", "{message}" } }
            match &*records.read() {
                None => rsx! { p { role: "status", "Loading restrictions…" } },
                Some(Err(_)) => rsx! { p { role: "alert", "Could not load restrictions." }
                    button { class: "btn", onclick: move |_| records.restart(), "Retry" } },
                Some(Ok(history)) => rsx! {
                    for latest in [history.rows.first().map(|r| (r.id, r.active))] {
                        RestrictionSummary {
                            key: "{latest:?}",
                            actor, user, kind, username: username.clone(),
                            protected: history.protected, rows: history.rows.clone(),
                            refresh: move |text: String| { message.set(text); records.restart(); }
                        }
                    }
                },
            }
        }
    }
}

#[component]
fn RestrictionSummary(
    actor: Uuid,
    user: Uuid,
    kind: RestrictionKind,
    rows: Vec<Restriction>,
    username: String,
    protected: bool,
    refresh: EventHandler<String>,
) -> Element {
    let mut expanded = use_signal(|| false);
    let page = use_signal(|| 0_u32);
    let active = rows.first().filter(|r| r.active);
    rsx! {
        if let Some(current) = active {
            {restriction_record(current)}
        }
        if protected && (actor == user || active.is_none()) {
            p { "Moderator accounts cannot be suspended." }
        } else {
            RestrictionForm {
                actor, user, kind, username, latest: rows.first().map(|r| r.id),
                active: active.is_some(), onchange: refresh,
            }
        }
        if rows.len() > usize::from(active.is_some()) {
            button {
                class: "admin-history-toggle",
                aria_expanded: expanded(),
                onclick: move |_| expanded.toggle(),
                if expanded() { "Hide restriction history" } else { "Show restriction history" }
            }
            if expanded() {
                if page() == 0 {
                    {past_decisions(&rows, page)}
                } else {
                    OlderRestrictions { key: "{page()}", actor, user, kind, page }
                }
            }
        }
        if active.is_some() || expanded() {
            div { class: "admin-filters",
                button { class: "btn", onclick: move |_| refresh.call(String::new()), "Refresh status" }
            }
        }
    }
}

#[component]
fn OlderRestrictions(
    actor: Uuid,
    user: Uuid,
    kind: RestrictionKind,
    mut page: Signal<u32>,
) -> Element {
    let index = page();
    let mut records = use_resource(move || restriction_history(Some(actor), kind, user, index));
    let result = records.read();
    match &*result {
        None => rsx! { p { role: "status", "Loading restriction history…" } },
        Some(Err(_)) => rsx! {
            p { role: "alert", "Could not load restriction history." }
            button { class: "btn", onclick: move |_| records.restart(), "Retry" }
            button { class: "btn", onclick: move |_| page -= 1, "Newer restrictions" }
        },
        Some(Ok(history)) => past_decisions(&history.rows, page),
    }
}

fn past_decisions(rows: &[Restriction], mut page: Signal<u32>) -> Element {
    // The extra row is a pagination sentinel, even when one slot belongs to the active decision.
    rsx! {
        for r in rows.iter().take(PAGE_SIZE).filter(|r| !r.active) {
            {restriction_record(r)}
        }
        div { class: "admin-filters",
            if page() > 0 {
                button { class: "btn", onclick: move |_| page -= 1, "Newer restrictions" }
            }
            if rows.len() > PAGE_SIZE {
                button { class: "btn", onclick: move |_| page += 1, "Older restrictions" }
            }
        }
    }
}

fn restriction_record(r: &Restriction) -> Element {
    rsx! {
        article { class: "admin-history", key: "{r.id}",
            strong { if r.active { "Active" } else if r.lifted_at.is_some() { "Lifted" } else { "Expired" } }
            small { "Applied by {r.applied_by} · {stamp(r.applied_at)}" }
            p { "{r.reason}" }
            if let Some(end) = r.ends_at { small { "Scheduled end · {stamp(end)}" } }
            else { small { "Duration · Permanent" } }
            if let Some(lifted) = r.lifted_at {
                small { "Lifted by {r.lifted_by.as_deref().unwrap_or(\"Former moderator\")} · {stamp(lifted)}" }
                p { "{r.lift_reason.as_deref().unwrap_or_default()}" }
            }
        }
    }
}

#[component]
fn RestrictionForm(
    actor: Uuid,
    user: Uuid,
    kind: RestrictionKind,
    username: String,
    latest: Option<i64>,
    active: bool,
    onchange: EventHandler<String>,
) -> Element {
    let mut editing = use_signal(|| false);
    let mut duration = use_signal(|| "day".to_owned());
    let mut custom = use_signal(String::new);
    let mut reason = use_signal(String::new);
    let mut pending = use_signal(|| None::<Action>);
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let (activity, restrict_label, indefinite_label) = match kind {
        RestrictionKind::Account => ("sign in", "Suspend account", "Permanently ban account"),
        RestrictionKind::Commenting => (
            "post comments and replies",
            "Restrict commenting",
            "Restrict commenting indefinitely",
        ),
        RestrictionKind::Publishing => (
            "publish recipes",
            "Restrict recipe publishing",
            "Restrict recipe publishing indefinitely",
        ),
    };
    let label = kind.label();
    let action_label = if active {
        "Lift restriction"
    } else {
        restrict_label
    };
    rsx! {
        if !editing() {
            if !active { p { "This account can {activity}." } }
            button { class: "btn", onclick: move |_| editing.set(true), "{action_label}" }
        } else {
            form { class: "admin-restriction-form", onsubmit: move |event| {
                event.prevent_default();
                if busy() || reason.read().trim().is_empty() { return; }
                error.set(String::new());
                if let Some(action) = pending() {
                    busy.set(true);
                    let note = reason();
                    spawn(async move {
                        match change_restriction(Some(actor), kind, user, action, note).await {
                            Ok(()) => {
                                editing.set(false);
                                onchange.call(if active { format!("{label} restriction lifted.") } else { format!("{label} restriction applied.") });
                            }
                            Err(err) => {
                                pending.set(None);
                                let text = match err {
                                    ServerFnError::ServerError { message, .. } => message,
                                    _ => "Could not save the change. Try again.".into(),
                                };
                                onchange.call(text);
                            }
                        }
                        busy.set(false);
                    });
                } else if let Some(id) = latest.filter(|_| active) {
                    pending.set(Some(Action::Lift { restriction: id }));
                } else {
                    match end_time(&duration(), &custom(), Utc::now()) {
                        Ok(ends_at) => pending.set(Some(Action::Apply { ends_at, previous: latest })),
                        Err(text) => error.set(text.into()),
                    }
                }
            },
                if let Some(action) = pending() {
                    if kind == RestrictionKind::Account {
                        div { class: "admin-account-confirmation", role: "alert",
                            match action {
                                Action::Apply { ends_at, .. } => rsx! {
                                    if let Some(end) = ends_at {
                                        strong { "Suspend @{username} until {stamp(end)}?" }
                                    } else {
                                        strong { "Permanently ban @{username}?" }
                                        p { "This ban has no end date. Only a moderator can lift it." }
                                    }
                                    p { "This signs the member out on every device and blocks sign-in. Existing content keeps its current visibility." }
                                },
                                Action::Lift { .. } => rsx! {
                                    strong { "Restore sign-in for @{username}?" }
                                    p { "They must sign in again. Other restrictions stay in effect." }
                                },
                            }
                        }
                    } else {
                        match action {
                            Action::Apply { ends_at: Some(end), .. } => rsx! { p { "This account can {activity} again on {stamp(end)}." } },
                            Action::Apply { ends_at: None, .. } => rsx! { p { "{label} will be restricted until a moderator lifts this restriction." } },
                            Action::Lift { .. } => rsx! { p { "This account will be able to {activity} immediately." } },
                        }
                    }
                    p { strong { "Reason " } "{reason}" }
                } else {
                    if !active {
                        label { "Duration"
                            select { value: duration(), onchange: move |event| duration.set(event.value()),
                                option { value: "day", "24 hours" } option { value: "week", "7 days" }
                                option { value: "custom", "Custom" } option { value: "permanent", "Permanent" }
                            }
                        }
                        if duration() == "custom" {
                            label { "End date and time (UTC)"
                                input { r#type: "datetime-local", required: true, value: custom(), oninput: move |e| custom.set(e.value()) }
                            }
                        }
                    }
                    if !active && kind == RestrictionKind::Account {
                        small { "The member will see this reason when they try to sign in. Leave out private details." }
                    }
                    label { if active { "Reason for lifting" } else { "Reason for restriction" }
                        textarea { required: true, maxlength: "2000", value: reason(), oninput: move |e| reason.set(e.value()) }
                    }
                }
                if !error.read().is_empty() { p { role: "alert", "{error}" } }
                div { class: "admin-filters",
                    button {
                        class: if kind == RestrictionKind::Account && matches!(pending(), Some(Action::Apply { .. })) { "btn btn-primary admin-confirm-ban" } else { "btn btn-primary" },
                        r#type: "submit", disabled: busy() || reason.read().trim().is_empty(),
                        match pending() {
                            None => "Review change",
                            Some(Action::Apply { ends_at: None, .. }) => indefinite_label,
                            Some(_) => action_label,
                        }
                    }
                    if pending().is_some() {
                        button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| pending.set(None), "Back" }
                    }
                    button { class: "btn", r#type: "button", disabled: busy(), onclick: move |_| {
                        editing.set(false); pending.set(None); reason.set(String::new()); error.set(String::new());
                        duration.set("day".into()); custom.set(String::new());
                    }, "Cancel" }
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[component]
    fn HistoryFixture(kind: RestrictionKind, active: bool, own_account: bool) -> Element {
        let actor = Uuid::nil();
        let user = if own_account {
            actor
        } else {
            Uuid::from_u128(1)
        };
        let now = Utc::now();
        let rows = (0..=PAGE_SIZE)
            .map(|i| Restriction {
                id: (PAGE_SIZE + 1 - i) as i64,
                active: active && i == 0,
                applied_by: "moderator".into(),
                applied_at: now - Duration::days(i as i64 + 1),
                reason: format!("Decision number {i}"),
                ends_at: (!active || i > 0).then_some(now - Duration::days(i as i64)),
                lifted_at: None,
                lifted_by: None,
                lift_reason: None,
            })
            .collect::<Vec<_>>();
        rsx! {
            RestrictionSummary {
                actor, user, kind, rows, username: "cook",
                protected: kind == RestrictionKind::Account, refresh: |_| {},
            }
        }
    }

    fn render_history(kind: RestrictionKind, active: bool, own_account: bool) -> String {
        let mut dom = VirtualDom::new_with_props(
            HistoryFixture,
            HistoryFixtureProps {
                kind,
                active,
                own_account,
            },
        );
        dom.rebuild_in_place();
        dioxus_ssr::render(&dom)
    }

    #[test]
    fn protected_account_only_offers_lift_for_another_moderators_active_ban() {
        for (active, own_account) in [(true, false), (false, false), (true, true), (false, true)] {
            let html = render_history(RestrictionKind::Account, active, own_account);
            assert_eq!(html.contains("Lift restriction"), active && !own_account);
            assert!(!html.contains("Suspend account"));
        }
    }

    #[test]
    fn active_decision_is_visible_without_expanding_past_restrictions() {
        let html = render_history(RestrictionKind::Commenting, true, false);
        assert!(html.contains("Decision number 0"));
        assert!(html.contains("Lift restriction"));
        assert!(html.contains("Show restriction history"));
        assert_eq!(html.matches("Decision number").count(), 1);
        assert!(!html.contains("Older restrictions"));
    }

    #[test]
    fn restriction_duration_choices_have_explicit_deadlines() {
        let now = "2030-12-31T18:00:00Z".parse::<DateTime<Utc>>().unwrap();
        assert_eq!(
            end_time("day", "", now),
            Ok(Some(now + Duration::hours(24)))
        );
        assert_eq!(end_time("week", "", now), Ok(Some(now + Duration::days(7))));
        assert_eq!(
            end_time("custom", "2031-01-01T00:15", now),
            Ok(Some(now + Duration::minutes(375)))
        );
        assert_eq!(end_time("permanent", "", now), Ok(None));
        for invalid in ["", "tomorrow", "2030-12-31T18:00"] {
            assert!(end_time("custom", invalid, now).is_err());
        }
    }
}
