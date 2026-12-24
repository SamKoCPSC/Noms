//! Browser adapter. Only discovery IDs cross the client/server boundary.
//! Signed-in retries stay bound to the account that made the discovery.
use crate::{
    achievement_journal::{
        account, discovery_ids, use_account_sync, Storage, SyncStatus, SyncTrigger, UnlockQueue,
    },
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

pub fn published(owner: Uuid, newly_unlocked: &[String]) {
    let mut notifications = consume_context::<Signal<UnlockQueue>>();
    notifications.write().push(Some(owner), newly_unlocked);
}

pub fn use_achievements(auth: Signal<AuthContext>) {
    let mut notifications = use_signal(UnlockQueue::default);
    provide_context(notifications);
    let mut progress = use_signal(Progress::default);
    provide_context(progress);
    let mut status = use_signal(|| SyncStatus::Idle);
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
                    if matches!(trigger, SyncTrigger::SignIn | SyncTrigger::Refresh) {
                        status.set(SyncStatus::Loading(owner));
                    }
                    let pending = storage.borrow().pending(owner);
                    for batch in trigger.batches(&pending) {
                        let Ok(update) = crate::api::achievements::sync_achievements(
                            Some(owner),
                            discovery_ids(batch),
                        )
                        .await
                        else {
                            if account(auth) == Some(owner) {
                                status.write().finish(owner, false);
                            }
                            tracing::warn!("Achievement sync pending until the next discovery, reconnect or sign-in");
                            break;
                        };
                        for entry in batch {
                            storage.borrow_mut().remove(Some(owner), entry.key);
                        }
                        if account(auth) == Some(owner) {
                            notifications.write().synced(
                                owner,
                                trigger,
                                batch,
                                &update.newly_unlocked,
                            );
                            progress.set(update.progress);
                            status.write().finish(owner, true);
                        }
                    }
                }
            }
        }
    });
    use_account_sync(
        auth,
        progress,
        storage.clone(),
        notifications,
        move |owner| {
            status.set(SyncStatus::Queued(owner));
            queue.send((owner, SyncTrigger::SignIn));
        },
    );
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
                let unlocked = progress.write().discover(&key, now);
                notifications.write().push(None, &unlocked);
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
