//! App-wide active step-timer context and persistent floating timer bar.
use crate::step_timers::{
    format_countdown, ActiveTimer, ActiveTimerStore, AlertKind, StartTimer, TimerAlert, TimerKey,
    TimerPhase,
};
use crate::utils::timer_alerts::{self, NotificationStatus};
use dioxus::prelude::*;

const STORAGE_KEY: &str = "noms_active_timers_v1";
const ACTIVE_TIMER_BAR_CSS: Asset = asset!("/assets/active-timer-bar.css");

#[derive(Clone, Copy, PartialEq)]
pub(crate) struct ActiveTimerContext {
    pub store: Signal<ActiveTimerStore>,
    pub now_ms: Signal<i64>,
    pub alert_banner: Signal<Option<TimerAlert>>,
    pub modal_open: Signal<bool>,
    pub notification_status: Signal<NotificationStatus>,
}

impl ActiveTimerContext {
    fn persist(&self) {
        let json = self.store.read().to_storage_json();
        timer_alerts::save_storage(STORAGE_KEY, &json);
    }

    pub(crate) fn start(&mut self, request: StartTimer) {
        timer_alerts::unlock_audio();
        let now = timer_alerts::now_ms();
        self.now_ms.set(now);
        let key = request.key.clone();
        self.store.write().start(request, now);
        self.clear_alert_for(&key);
        self.persist();
    }

    pub(crate) fn pause(&mut self, key: &TimerKey) {
        let now = timer_alerts::now_ms();
        self.now_ms.set(now);
        self.store.write().pause(key, now);
        self.persist();
    }

    pub(crate) fn resume(&mut self, key: &TimerKey) {
        timer_alerts::unlock_audio();
        let now = timer_alerts::now_ms();
        self.now_ms.set(now);
        self.store.write().resume(key, now);
        self.persist();
    }

    fn clear_alert_for(&mut self, key: &TimerKey) {
        if self
            .alert_banner
            .read()
            .as_ref()
            .is_some_and(|alert| &alert.key == key)
        {
            self.alert_banner.set(None);
        }
    }

    pub(crate) fn add_minute(&mut self, key: &TimerKey) {
        timer_alerts::unlock_audio();
        let now = timer_alerts::now_ms();
        self.now_ms.set(now);
        self.store.write().add_minute(key, now);
        self.clear_alert_for(key);
        self.persist();
    }

    pub(crate) fn reset(&mut self, key: &TimerKey) {
        self.now_ms.set(timer_alerts::now_ms());
        self.store.write().reset(key);
        self.clear_alert_for(key);
        self.persist();
    }

    pub(crate) fn dismiss(&mut self, key: &TimerKey) {
        self.store.write().dismiss(key);
        self.clear_alert_for(key);
        self.persist();
    }

    pub(crate) fn toggle_mute(&mut self) {
        let next = !self.store.read().muted;
        self.store.write().muted = next;
        if !next {
            timer_alerts::unlock_audio();
        }
        self.persist();
    }

    pub(crate) fn toggle_notifications(&mut self) {
        if self.store.read().notifications_enabled {
            self.store.write().notifications_enabled = false;
            self.persist();
            return;
        }
        if (self.notification_status)() == NotificationStatus::Granted {
            self.store.write().notifications_enabled = true;
            self.persist();
            return;
        }
        let mut ctx = *self;
        timer_alerts::request_notification_permission(move |status| {
            ctx.notification_status.set(status);
            if status == NotificationStatus::Granted {
                ctx.store.write().notifications_enabled = true;
                ctx.persist();
            }
        });
    }

    pub(crate) fn dismiss_alert(&mut self) {
        self.alert_banner.set(None);
    }

    #[cfg_attr(not(target_arch = "wasm32"), allow(dead_code))]
    pub(crate) fn tick_now(&mut self) {
        let now = timer_alerts::now_ms();
        self.now_ms.set(now);
        if !self.store.read().needs_tick(now) {
            return;
        }
        let alerts = self.store.write().tick(now);
        if alerts.is_empty() {
            return;
        }
        self.persist();
        let muted = self.store.read().muted;
        let notify = self.store.read().notifications_enabled;
        for alert in alerts {
            self.alert_banner.set(Some(alert.clone()));
            if !muted {
                timer_alerts::play_chime(alert.kind);
            }
            if notify {
                timer_alerts::send_notification(&alert.title, &alert.body);
            }
        }
    }
}

pub(crate) fn try_active_timers() -> Option<ActiveTimerContext> {
    try_use_context::<ActiveTimerContext>()
}

pub(crate) fn use_active_timers_provider() -> ActiveTimerContext {
    // Match SSR defaults during hydration, then restore localStorage and browser
    // notification state inside a post-hydration effect on WASM.
    let store = use_signal(ActiveTimerStore::default);
    let now_ms = use_signal(|| 0i64);
    let alert_banner = use_signal(|| None::<TimerAlert>);
    let modal_open = use_signal(|| false);
    let notification_status = use_signal(|| NotificationStatus::Unsupported);
    let ctx = ActiveTimerContext {
        store,
        now_ms,
        alert_banner,
        modal_open,
        notification_status,
    };
    use_context_provider(|| ctx);

    #[cfg(target_arch = "wasm32")]
    {
        use std::cell::{Cell, RefCell};
        use std::rc::Rc;

        let hydrated = use_hook(|| Rc::new(Cell::new(false)));
        let mut ctx_hydrate = ctx;
        use_effect(move || {
            if hydrated.replace(true) {
                return;
            }
            ctx_hydrate
                .notification_status
                .set(timer_alerts::notification_status());
            if let Some(raw) = timer_alerts::load_storage(STORAGE_KEY) {
                let restored = ActiveTimerStore::from_storage_json(&raw);
                ctx_hydrate.store.set(restored);
                ctx_hydrate.tick_now();
            } else {
                ctx_hydrate.now_ms.set(timer_alerts::now_ms());
            }
        });

        let interval_slot: Rc<RefCell<Option<gloo_timers::callback::Interval>>> =
            use_hook(|| Rc::new(RefCell::new(None)));
        let interval_slot_effect = interval_slot.clone();
        let ctx_tick = ctx;
        use_effect(move || {
            let running = ctx_tick.store.read().has_running();
            let mut slot = interval_slot_effect.borrow_mut();
            if running {
                if slot.is_none() {
                    let mut tick_ctx = ctx_tick;
                    *slot = Some(gloo_timers::callback::Interval::new(250, move || {
                        tick_ctx.tick_now();
                    }));
                }
            } else {
                *slot = None;
            }
        });
        use_drop(move || {
            *interval_slot.borrow_mut() = None;
        });

        let mut ctx_vis = ctx;
        let _visibility = use_hook(move || {
            Rc::new(timer_alerts::VisibilityListener::mount(move || {
                if ctx_vis.store.read().has_running() {
                    ctx_vis.tick_now();
                }
            }))
        });
    }

    ctx
}

fn phase_badge(phase: TimerPhase) -> Option<&'static str> {
    match phase {
        TimerPhase::Running => None,
        TimerPhase::CheckNow => Some("Check now"),
        TimerPhase::Paused => Some("Paused"),
        TimerPhase::Finished => Some("Done"),
    }
}

fn most_urgent_index(timers: &[ActiveTimer], now_ms: i64) -> usize {
    timers
        .iter()
        .enumerate()
        .min_by_key(|(_, timer)| {
            let priority = match timer.phase(now_ms) {
                TimerPhase::Finished => 0u8,
                TimerPhase::CheckNow => 1,
                TimerPhase::Running => 2,
                TimerPhase::Paused => 3,
            };
            (priority, timer.remaining_ms(now_ms))
        })
        .map_or(0, |(idx, _)| idx)
}

#[component]
pub(crate) fn ActiveTimerBar(#[props(default)] in_modal: bool) -> Element {
    let mut collapsed = use_signal(|| false);
    let has_router = try_use_context::<dioxus::router::RouterContext>().is_some();
    let Some(mut ctx) = try_active_timers() else {
        return rsx! {};
    };
    // Avoid duplicate regions and duplicate aria-live alerts while the top-layer
    // cooking modal displays its own docked timer bar.
    if !in_modal && (ctx.modal_open)() {
        return rsx! {};
    }

    let snapshot = ctx.store.read().clone();
    let banner = ctx.alert_banner.read().clone();
    if snapshot.timers.is_empty() && banner.is_none() {
        return rsx! {};
    }

    let now = (ctx.now_ms)();
    let notif_status = (ctx.notification_status)();
    let total = snapshot.timers.len();
    let muted = snapshot.muted;
    let notifications_enabled = snapshot.notifications_enabled;
    let is_collapsed = total > 1 && collapsed();
    let visible_timers: Vec<ActiveTimer> = if is_collapsed {
        let idx = most_urgent_index(&snapshot.timers, now);
        snapshot.timers.into_iter().nth(idx).into_iter().collect()
    } else {
        snapshot.timers
    };

    let heading = if total == 1 {
        "Active timer".to_string()
    } else if total > 1 {
        format!("{total} active timers")
    } else {
        "Timer alert".to_string()
    };

    rsx! {
        document::Stylesheet { href: ACTIVE_TIMER_BAR_CSS }
        aside {
            class: if in_modal { "active-timer-bar active-timer-bar--modal" } else { "active-timer-bar" },
            role: "region",
            aria_label: "Active timers",
            if let Some(alert) = banner {
                div {
                    class: "active-timer-bar__alert",
                    role: "status",
                    aria_live: if alert.kind == AlertKind::Finished { "assertive" } else { "polite" },
                    "data-kind": if alert.kind == AlertKind::Finished { "finished" } else { "check_now" },
                    div { class: "active-timer-bar__alert-copy",
                        strong { "{alert.title}" }
                        span { "{alert.body}" }
                    }
                    button {
                        r#type: "button",
                        class: "active-timer-bar__btn",
                        aria_label: "Dismiss timer alert",
                        onclick: move |_| ctx.dismiss_alert(),
                        "Dismiss"
                    }
                }
            }
            div { class: "active-timer-bar__header",
                span { class: "active-timer-bar__heading", "{heading}" }
                div { class: "active-timer-bar__header-actions",
                    if total > 1 {
                        button {
                            r#type: "button",
                            class: "active-timer-bar__btn",
                            aria_expanded: (!is_collapsed).to_string(),
                            onclick: move |_| collapsed.set(!collapsed()),
                            if is_collapsed { "Show all ({total})" } else { "Compact" }
                        }
                    }
                    button {
                        r#type: "button",
                        class: "active-timer-bar__btn",
                        aria_pressed: muted.to_string(),
                        aria_label: if muted { "Unmute timer chime" } else { "Mute timer chime" },
                        onclick: move |_| ctx.toggle_mute(),
                        if muted { "Muted" } else { "Mute" }
                    }
                    if notif_status != NotificationStatus::Unsupported {
                        button {
                            r#type: "button",
                            class: "active-timer-bar__btn",
                            disabled: notif_status == NotificationStatus::Denied,
                            aria_pressed: notifications_enabled.to_string(),
                            title: if notif_status == NotificationStatus::Denied {
                                "Browser notifications are blocked for this site"
                            } else {
                                "Show browser notifications when a timer reaches its mark"
                            },
                            onclick: move |_| ctx.toggle_notifications(),
                            if notifications_enabled { "Alerts on" } else { "Alerts" }
                        }
                    }
                }
            }
            if !visible_timers.is_empty() {
                div { class: "active-timer-bar__list",
                    for timer in visible_timers {
                        {
                            let phase = timer.phase(now);
                            let phase_str = phase.as_str();
                            let remaining = format_countdown(timer.remaining_ms(now));
                            let title = timer.display_title();
                            let recipe_id_str = timer.key.recipe_id.to_string();
                            let key_id = format!("{}-{}-{}", timer.key.recipe_id, timer.key.step_id.0, timer.key.timer_id);
                            let key_toggle = timer.key.clone();
                            let key_plus = timer.key.clone();
                            let key_reset = timer.key.clone();
                            let key_dismiss = timer.key;
                            rsx! {
                                div {
                                    key: "{key_id}",
                                    class: "active-timer-bar__item",
                                    "data-phase": phase_str,
                                    div { class: "active-timer-bar__row",
                                        div { class: "active-timer-bar__meta",
                                            span { class: "active-timer-bar__title", "{title}" }
                                            if has_router {
                                                Link {
                                                    to: crate::Route::RecipeDetail { id: recipe_id_str.clone() },
                                                    class: "active-timer-bar__recipe",
                                                    "{timer.recipe_title}"
                                                }
                                            } else {
                                                a {
                                                    href: "/recipes/{recipe_id_str}",
                                                    class: "active-timer-bar__recipe",
                                                    "{timer.recipe_title}"
                                                }
                                            }
                                        }
                                        div { class: "active-timer-bar__clock-wrap",
                                            span { class: "active-timer-bar__clock", "{remaining}" }
                                            if let Some(badge) = phase_badge(phase) {
                                                span {
                                                    class: "active-timer-bar__badge",
                                                    "data-phase": phase_str,
                                                    "{badge}"
                                                }
                                            }
                                        }
                                    }
                                    div { class: "active-timer-bar__controls",
                                        if matches!(phase, TimerPhase::Running | TimerPhase::CheckNow) {
                                            button {
                                                r#type: "button",
                                                class: "active-timer-bar__btn",
                                                aria_label: "Pause {title}",
                                                onclick: move |_| ctx.pause(&key_toggle),
                                                "Pause"
                                            }
                                        } else if phase == TimerPhase::Paused {
                                            button {
                                                r#type: "button",
                                                class: "active-timer-bar__btn",
                                                aria_label: "Resume {title}",
                                                onclick: move |_| ctx.resume(&key_toggle),
                                                "Resume"
                                            }
                                        }
                                        button {
                                            r#type: "button",
                                            class: "active-timer-bar__btn",
                                            aria_label: "Add 1 minute to {title}",
                                            onclick: move |_| ctx.add_minute(&key_plus),
                                            "+1 min"
                                        }
                                        button {
                                            r#type: "button",
                                            class: "active-timer-bar__btn",
                                            aria_label: "Reset {title}",
                                            onclick: move |_| ctx.reset(&key_reset),
                                            "Reset"
                                        }
                                        button {
                                            r#type: "button",
                                            class: "active-timer-bar__btn active-timer-bar__btn--dismiss",
                                            aria_label: "Dismiss {title}",
                                            onclick: move |_| ctx.dismiss(&key_dismiss),
                                            "×"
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

#[cfg(test)]
mod tests {
    use super::*;
    use crate::step_timers::AlertKind;
    use crate::types::RecipeNodeId;

    fn render_bar(
        store_value: ActiveTimerStore,
        now: i64,
        banner: Option<TimerAlert>,
        modal_open_value: bool,
        in_modal: bool,
    ) -> String {
        let mut dom = VirtualDom::new_with_props(
            TestHost,
            TestHostProps {
                store_value,
                now,
                banner,
                modal_open_value,
                in_modal,
            },
        );
        dom.rebuild_in_place();
        dioxus_ssr::render(&dom)
    }

    #[component]
    fn TestHost(
        store_value: ActiveTimerStore,
        now: i64,
        banner: Option<TimerAlert>,
        modal_open_value: bool,
        in_modal: bool,
    ) -> Element {
        let store = use_signal(move || store_value.clone());
        let now_ms = use_signal(move || now);
        let alert_banner = use_signal(move || banner.clone());
        let modal_open = use_signal(move || modal_open_value);
        let notification_status = use_signal(|| NotificationStatus::Default);
        use_context_provider(|| ActiveTimerContext {
            store,
            now_ms,
            alert_banner,
            modal_open,
            notification_status,
        });
        rsx! { ActiveTimerBar { in_modal } }
    }

    #[test]
    fn active_timer_bar_renders_controls_status_badges_and_recipe_link() {
        let recipe_id = uuid::Uuid::new_v4();
        let mut store = ActiveTimerStore::default();
        let key_range = TimerKey {
            recipe_id,
            step_id: RecipeNodeId::default(),
            timer_id: "range".into(),
        };
        store.start(
            StartTimer {
                key: key_range.clone(),
                recipe_title: "Cheesecake".into(),
                step_label: "Step 6".into(),
                label: "Bake".into(),
                duration_seconds: 900,
                max_duration_seconds: Some(1200),
            },
            0,
        );
        let alerts = store.tick(900_000);
        assert_eq!(alerts.len(), 1);
        assert_eq!(alerts[0].kind, AlertKind::CheckNow);

        let key_paused = TimerKey {
            recipe_id,
            step_id: RecipeNodeId::default(),
            timer_id: "paused".into(),
        };
        store.start(
            StartTimer {
                key: key_paused.clone(),
                recipe_title: "Cheesecake".into(),
                step_label: "Step 2".into(),
                label: "Chill".into(),
                duration_seconds: 300,
                max_duration_seconds: None,
            },
            900_000,
        );
        store.pause(&key_paused, 960_000);

        let html = render_bar(store, 900_000, Some(alerts[0].clone()), false, false);
        assert!(html.contains("active-timer-bar"), "{html}");
        assert!(html.contains("Check now"), "{html}");
        assert!(html.contains("5:00"), "{html}");
        assert!(html.contains("Step 6 · Bake"), "{html}");
        assert!(html.contains(&format!("/recipes/{recipe_id}")), "{html}");
        assert!(html.contains("Pause"), "{html}");
        assert!(html.contains("Resume"), "{html}");
        assert!(html.contains("+1 min"), "{html}");
        assert!(html.contains("Reset"), "{html}");
        assert!(html.contains("Mute"), "{html}");
        assert!(html.contains("Alerts"), "{html}");
    }

    #[test]
    fn active_timer_bar_hides_background_region_while_cooking_modal_is_open() {
        let recipe_id = uuid::Uuid::new_v4();
        let mut store = ActiveTimerStore::default();
        store.start(
            StartTimer {
                key: TimerKey {
                    recipe_id,
                    step_id: RecipeNodeId::default(),
                    timer_id: "t1".into(),
                },
                recipe_title: "Cheesecake".into(),
                step_label: "Step 1".into(),
                label: "Simmer".into(),
                duration_seconds: 120,
                max_duration_seconds: None,
            },
            0,
        );
        let background_html = render_bar(store.clone(), 0, None, true, false);
        assert!(
            !background_html.contains("active-timer-bar"),
            "{background_html}"
        );

        let modal_html = render_bar(store, 0, None, true, true);
        assert!(
            modal_html.contains("active-timer-bar--modal"),
            "{modal_html}"
        );
        assert!(modal_html.contains("Step 1 · Simmer"), "{modal_html}");
    }

    #[test]
    fn provider_starts_ssr_clean_and_bar_handles_empty_to_active_transitions_and_alert_clear() {
        let recipe_id = uuid::Uuid::new_v4();
        let step_id = RecipeNodeId::default();
        let key = TimerKey {
            recipe_id,
            step_id,
            timer_id: "t1".into(),
        };
        let handle = std::rc::Rc::new(std::cell::RefCell::new(None::<ActiveTimerContext>));
        let handle_prop = handle.clone();

        #[component]
        fn LifecycleHost(
            slot: std::rc::Rc<std::cell::RefCell<Option<ActiveTimerContext>>>,
        ) -> Element {
            let ctx = use_active_timers_provider();
            *slot.borrow_mut() = Some(ctx);
            rsx! { ActiveTimerBar { in_modal: false } }
        }

        let mut dom =
            VirtualDom::new_with_props(LifecycleHost, LifecycleHostProps { slot: handle_prop });
        dom.rebuild_in_place();
        // Initial SSR/hydration pass must be empty and use SSR-safe defaults.
        let initial_html = dioxus_ssr::render(&dom);
        assert!(!initial_html.contains("active-timer-bar"), "{initial_html}");
        let mut ctx = handle.borrow().expect("provider context");
        assert_eq!((ctx.notification_status)(), NotificationStatus::Unsupported);

        // Seed a stale finished banner for `key`, then restart via `start()` and verify it clears.
        ctx.alert_banner.set(Some(TimerAlert {
            key: key.clone(),
            kind: AlertKind::Finished,
            title: "Step 1 · Simmer".into(),
            body: "Cheesecake timer is done.".into(),
        }));
        ctx.start(StartTimer {
            key: key.clone(),
            recipe_title: "Cheesecake".into(),
            step_label: "Step 1".into(),
            label: "Simmer".into(),
            duration_seconds: 120,
            max_duration_seconds: None,
        });
        assert!(ctx.alert_banner.read().is_none());
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        let active_html = dioxus_ssr::render(&dom);
        assert!(active_html.contains("active-timer-bar"), "{active_html}");
        assert!(active_html.contains("Step 1 · Simmer"), "{active_html}");

        // Dismissing transitions back to empty without hook-order issues.
        ctx.dismiss(&key);
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        let dismissed_html = dioxus_ssr::render(&dom);
        assert!(
            !dismissed_html.contains("active-timer-bar"),
            "{dismissed_html}"
        );
    }
}
