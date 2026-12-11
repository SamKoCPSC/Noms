use crate::api::commenting_restrictions::{
    change_restriction, restriction_history, stamp, Action, RestrictionKind,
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
pub(super) fn RestrictionPanel(actor: Uuid, user: Uuid, kind: RestrictionKind) -> Element {
    let label = kind.label();
    let mut page = use_signal(|| 0_u32);
    let mut expanded = use_signal(|| false);
    let mut records = use_resource(move || restriction_history(Some(actor), kind, user, page()));
    let mut message = use_signal(String::new);
    rsx! {
        section { class: "neumo-card admin-card", aria_label: "{label} restrictions",
            h2 { "{label} restrictions" }
            if !message.read().is_empty() { p { role: "status", "{message}" } }
            match &*records.read() {
                None => rsx! { p { role: "status", "Loading restrictions…" } },
                Some(Err(_)) => rsx! { p { role: "alert", "Could not load restrictions." }
                    button { class: "btn", onclick: move |_| records.restart(), "Retry" } },
                Some(Ok(rows)) => rsx! {
                    if page() == 0 {
                        RestrictionForm {
                            key: "{rows.first().map(|r| (r.id, r.active)):?}",
                            actor, user, kind, latest: rows.first().map(|r| r.id),
                            active: rows.first().is_some_and(|r| r.active),
                            onchange: move |text: String| { message.set(text); records.restart(); }
                        }
                    }
                    if !rows.is_empty() || page() > 0 {
                        if page() == 0 && !rows.first().is_some_and(|r| r.active) {
                            button {
                                class: "admin-history-toggle",
                                aria_expanded: expanded(),
                                onclick: move |_| expanded.toggle(),
                                if expanded() { "Hide restriction history" } else { "Show restriction history" }
                            }
                        } else {
                            h3 { "Restriction history" }
                        }
                        if expanded() || page() > 0 || rows.first().is_some_and(|r| r.active) {
                            for r in rows.iter().take(PAGE_SIZE) {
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
                            div { class: "admin-filters",
                                button { class: "btn", onclick: move |_| records.restart(), "Refresh status" }
                                if page() > 0 {
                                    button { class: "btn", onclick: move |_| { expanded.set(true); page -= 1; }, "Newer restrictions" }
                                }
                                if rows.len() > PAGE_SIZE {
                                    button { class: "btn", onclick: move |_| page += 1, "Older restrictions" }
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
fn RestrictionForm(
    actor: Uuid,
    user: Uuid,
    kind: RestrictionKind,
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
                    match action {
                        Action::Apply { ends_at: Some(end), .. } => rsx! { p { "This account can {activity} again on {stamp(end)}." } },
                        Action::Apply { ends_at: None, .. } => rsx! { p { "{label} will be restricted until a moderator lifts this restriction." } },
                        Action::Lift { .. } => rsx! { p { "This account will be able to {activity} immediately." } },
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
                    label { if active { "Reason for lifting" } else { "Reason for restriction" }
                        textarea { required: true, maxlength: "2000", value: reason(), oninput: move |e| reason.set(e.value()) }
                    }
                }
                if !error.read().is_empty() { p { role: "alert", "{error}" } }
                div { class: "admin-filters",
                    button { class: "btn btn-primary", r#type: "submit", disabled: busy() || reason.read().trim().is_empty(),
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
