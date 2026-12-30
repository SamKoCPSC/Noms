//! Browser audio chime and optional Notification API helpers for step timers.

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
#[cfg_attr(not(target_arch = "wasm32"), allow(dead_code))]
pub(crate) enum NotificationStatus {
    Unsupported,
    Default,
    Granted,
    Denied,
}

#[cfg(target_arch = "wasm32")]
mod browser {
    use super::NotificationStatus;
    use crate::step_timers::AlertKind;
    use std::cell::RefCell;
    use wasm_bindgen::{JsCast, JsValue};
    use web_sys::{AudioContext, Notification, NotificationOptions, NotificationPermission};

    thread_local! {
        static AUDIO_CTX: RefCell<Option<AudioContext>> = const { RefCell::new(None) };
    }

    pub(crate) fn now_ms() -> i64 {
        js_sys::Date::now() as i64
    }

    fn ensure_audio_context() -> Option<AudioContext> {
        AUDIO_CTX.with(|slot| {
            let mut slot = slot.borrow_mut();
            if slot.is_none() {
                *slot = AudioContext::new().ok();
            }
            slot.clone()
        })
    }

    pub(crate) fn unlock_audio() {
        if let Some(ctx) = ensure_audio_context() {
            let _ = ctx.resume();
        }
    }

    pub(crate) fn play_chime(kind: AlertKind) {
        let Some(ctx) = ensure_audio_context() else {
            return;
        };
        let _ = ctx.resume();
        let base = ctx.current_time();
        let notes: &[(f32, f64, f64)] = match kind {
            AlertKind::CheckNow => &[(587.33, 0.0, 0.16), (783.99, 0.18, 0.24)],
            AlertKind::Finished => &[
                (523.25, 0.0, 0.16),
                (659.25, 0.16, 0.16),
                (783.99, 0.32, 0.32),
            ],
        };
        for &(freq, offset, duration) in notes {
            let (Ok(osc), Ok(gain)) = (ctx.create_oscillator(), ctx.create_gain()) else {
                return;
            };
            osc.frequency().set_value(freq);
            let start = base + offset;
            let end = start + duration;
            let _ = gain.gain().set_value_at_time(0.0001, start);
            let _ = gain
                .gain()
                .exponential_ramp_to_value_at_time(0.18, start + 0.02);
            let _ = gain.gain().exponential_ramp_to_value_at_time(0.0001, end);
            if osc.connect_with_audio_node(&gain).is_ok()
                && gain.connect_with_audio_node(&ctx.destination()).is_ok()
            {
                let _ = osc.start_with_when(start);
                let _ = osc.stop_with_when(end + 0.02);
            }
        }
    }

    fn has_notification_api() -> bool {
        let Some(window) = web_sys::window() else {
            return false;
        };
        js_sys::Reflect::has(&window, &JsValue::from_str("Notification")).unwrap_or(false)
    }

    fn map_permission(permission: NotificationPermission) -> NotificationStatus {
        match permission {
            NotificationPermission::Granted => NotificationStatus::Granted,
            NotificationPermission::Denied => NotificationStatus::Denied,
            NotificationPermission::Default => NotificationStatus::Default,
            _ => NotificationStatus::Unsupported,
        }
    }

    pub(crate) fn notification_status() -> NotificationStatus {
        if !has_notification_api() {
            return NotificationStatus::Unsupported;
        }
        map_permission(Notification::permission())
    }

    pub(crate) fn request_notification_permission(
        on_result: impl FnOnce(NotificationStatus) + 'static,
    ) {
        if !has_notification_api() {
            on_result(NotificationStatus::Unsupported);
            return;
        }
        let Ok(promise) = Notification::request_permission() else {
            on_result(notification_status());
            return;
        };
        wasm_bindgen_futures::spawn_local(async move {
            let status = match wasm_bindgen_futures::JsFuture::from(promise)
                .await
                .ok()
                .and_then(|val| val.as_string())
                .as_deref()
            {
                Some("granted") => NotificationStatus::Granted,
                Some("denied") => NotificationStatus::Denied,
                Some("default") => NotificationStatus::Default,
                _ => notification_status(),
            };
            on_result(status);
        });
    }

    pub(crate) fn send_notification(title: &str, body: &str) {
        if notification_status() != NotificationStatus::Granted {
            return;
        }
        let options = NotificationOptions::new();
        options.set_body(body);
        let _ = Notification::new_with_options(title, &options);
    }

    pub(crate) fn load_storage(key: &str) -> Option<String> {
        web_sys::window()?
            .local_storage()
            .ok()
            .flatten()?
            .get_item(key)
            .ok()
            .flatten()
    }

    pub(crate) fn save_storage(key: &str, value: &str) {
        if let Some(storage) = web_sys::window()
            .and_then(|window| window.local_storage().ok())
            .flatten()
        {
            let _ = storage.set_item(key, value);
        }
    }

    pub(crate) struct VisibilityListener {
        target: web_sys::EventTarget,
        callback: wasm_bindgen::closure::Closure<dyn FnMut(web_sys::Event)>,
    }

    impl VisibilityListener {
        pub(crate) fn mount(mut on_visible: impl FnMut() + 'static) -> Option<Self> {
            let document = web_sys::window()?.document()?;
            let doc_check = document.clone();
            let target: web_sys::EventTarget = document.into();
            let callback =
                wasm_bindgen::closure::Closure::wrap(Box::new(move |_: web_sys::Event| {
                    if !doc_check.hidden() {
                        on_visible();
                    }
                })
                    as Box<dyn FnMut(web_sys::Event)>);
            target
                .add_event_listener_with_callback(
                    "visibilitychange",
                    callback.as_ref().unchecked_ref(),
                )
                .ok()?;
            Some(Self { target, callback })
        }
    }

    impl Drop for VisibilityListener {
        fn drop(&mut self) {
            let _ = self.target.remove_event_listener_with_callback(
                "visibilitychange",
                self.callback.as_ref().unchecked_ref(),
            );
        }
    }
}

#[cfg(not(target_arch = "wasm32"))]
mod stub {
    use super::NotificationStatus;
    use crate::step_timers::AlertKind;

    pub(crate) fn now_ms() -> i64 {
        chrono::Utc::now().timestamp_millis()
    }

    pub(crate) fn unlock_audio() {}

    #[allow(dead_code)]
    pub(crate) fn play_chime(_kind: AlertKind) {}

    #[allow(dead_code)]
    pub(crate) fn notification_status() -> NotificationStatus {
        NotificationStatus::Unsupported
    }

    pub(crate) fn request_notification_permission(
        on_result: impl FnOnce(NotificationStatus) + 'static,
    ) {
        on_result(NotificationStatus::Unsupported);
    }

    #[allow(dead_code)]
    pub(crate) fn send_notification(_title: &str, _body: &str) {}

    #[allow(dead_code)]
    pub(crate) fn load_storage(_key: &str) -> Option<String> {
        None
    }

    pub(crate) fn save_storage(_key: &str, _value: &str) {}
}

#[cfg(target_arch = "wasm32")]
pub(crate) use browser::*;
#[cfg(not(target_arch = "wasm32"))]
pub(crate) use stub::*;
