//! Browser adapter. Only discovery IDs cross the client/server boundary.
//! Signed-in retries stay bound to the account that made the discovery.
use crate::{
    achievement_journal::{account, use_account_sync, Storage, SyncTrigger},
    auth::context::AuthContext,
};
use chrono::Utc;
use dioxus::prelude::*;
use futures_util::StreamExt;
use noms::achievements::{is_discovery, Progress, ENTER_VILLAGE};
use std::{cell::RefCell, rc::Rc};
use uuid::Uuid;
use wasm_bindgen::{closure::Closure, JsCast};
use web_sys::{CustomEvent, Event, Window};

const DISCOVERY: &str = "noms:discovery";

pub fn entered_village() {
    if let (Some(window), Ok(event)) = (web_sys::window(), Event::new("noms:entered-village")) {
        let _ = window.dispatch_event(&event);
    }
}

struct Listener {
    window: Window,
    callback: Closure<dyn FnMut(Event)>,
}

const EVENTS: [&str; 3] = [DISCOVERY, "noms:entered-village", "online"];
impl Drop for Listener {
    fn drop(&mut self) {
        for name in EVENTS {
            let _ = self
                .window
                .remove_event_listener_with_callback(name, self.callback.as_ref().unchecked_ref());
        }
    }
}

pub fn use_achievements(auth: Signal<AuthContext>) {
    let mut progress = use_signal(Progress::default);
    provide_context(progress);
    let mut status = use_signal(|| None::<(Uuid, SyncStatus)>);
    provide_context(status);
    let storage = use_hook(|| Rc::new(RefCell::new(Storage::default())));
    let queue = use_coroutine({
        let storage = storage.clone();
        move |mut requests: UnboundedReceiver<(Uuid, SyncTrigger)>| {
            let storage = storage.clone();
            async move {
                while let Some((owner, trigger)) = requests.next().await {
                    if account(auth) != Some(owner) {
                        continue;
                    }
                    let pending = storage.borrow().pending(owner);
                    for batch in trigger.batches(&pending) {
                        let Ok(update) = crate::api::achievements::sync_achievements(
                            Some(owner),
                            batch.to_vec(),
                        )
                        .await
                        else {
                            if account(auth) == Some(owner) {
                                status.set(Some((owner, SyncStatus::Failed)));
                            }
                            tracing::warn!("Achievement sync pending until the next discovery, reconnect or sign-in");
                            break;
                        };
                        for key in batch {
                            storage.borrow_mut().remove(Some(owner), key);
                        }
                        if account(auth) == Some(owner) {
                            progress.set(update.progress);
                            status.set(Some((owner, SyncStatus::Ready)));
                        }
                    }
                }
            }
        }
    });
    use_account_sync(auth, progress, storage.clone(), move |owner| {
        status.set(Some((owner, SyncStatus::Loading)));
        queue.send((owner, SyncTrigger::SignIn));
    });
    use_hook(move || {
        let window = web_sys::window()?;
        let callback = Closure::new(move |event: Event| {
            let owner = account(auth);
            if event.type_() == "online" {
                if let Some(owner) = owner {
                    queue.send((owner, SyncTrigger::Reconnect));
                }
                return;
            }
            let key = if event.type_() == DISCOVERY {
                let Some(key) = event
                    .dyn_ref::<CustomEvent>()
                    .and_then(|e| e.detail().as_string())
                else {
                    return;
                };
                key
            } else {
                ENTER_VILLAGE.to_string()
            };
            if !is_discovery(&key) || progress.peek().discoveries.contains(&key) {
                return;
            }
            let now = Utc::now();
            storage.borrow_mut().save(owner, &key, now);
            if let Some(owner) = owner {
                queue.send((owner, SyncTrigger::Discovery));
            } else {
                progress.write().discover(&key, now);
            }
        });
        let listener = Rc::new(Listener { window, callback });
        for name in EVENTS {
            listener
                .window
                .add_event_listener_with_callback(name, listener.callback.as_ref().unchecked_ref())
                .ok()?;
        }
        Some(listener)
    });
}

#[derive(Clone, Copy, PartialEq)]
enum SyncStatus {
    Loading,
    Ready,
    Failed,
}

/// A fresh snapshot includes recipes published since the last discovery. Queue
/// it behind any outstanding waves so a slower response can't undo progress.
pub fn use_book_progress() -> (Option<Result<Progress, ()>>, Callback<()>) {
    let auth = use_context::<Signal<AuthContext>>();
    let signed_in_owner = use_memo(move || account(auth));
    let progress = use_context::<Signal<Progress>>();
    let mut status = use_context::<Signal<Option<(Uuid, SyncStatus)>>>();
    let queue = use_coroutine_handle::<(Uuid, SyncTrigger)>();
    let refresh = use_callback(move |()| {
        // On first load the sign-in sync is already responsible for fetching it.
        if let Some(owner) = signed_in_owner() {
            let current = *status.peek();
            if matches!(current, Some((id, SyncStatus::Ready | SyncStatus::Failed)) if id == owner)
            {
                status.set(Some((owner, SyncStatus::Loading)));
                queue.send((owner, SyncTrigger::Refresh));
            }
        }
    });
    use_effect(move || refresh.call(()));
    let snapshot = match status() {
        Some((owner, state)) if signed_in_owner() == Some(owner) => match state {
            SyncStatus::Ready => Some(Ok(progress())),
            SyncStatus::Failed => Some(Err(())),
            SyncStatus::Loading => None,
        },
        _ => None,
    };
    (snapshot, refresh)
}
