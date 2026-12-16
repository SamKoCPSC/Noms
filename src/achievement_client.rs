//! Browser adapter. Only discovery IDs cross the client/server boundary.
//! Signed-in retries stay bound to the account that made the discovery.
use crate::{achievement_journal::Storage, auth::context::AuthContext};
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

fn account(auth: Signal<AuthContext>) -> Option<Uuid> {
    let current = auth.read();
    current.current_user_id.filter(|_| current.is_authenticated)
}

pub fn use_achievements(auth: Signal<AuthContext>) {
    let mut progress = use_signal(Progress::default);
    provide_context(progress);
    let storage = use_hook(|| Rc::new(RefCell::new(Storage::default())));
    let queue = use_coroutine({
        let storage = storage.clone();
        move |mut requests: UnboundedReceiver<(Uuid, bool)>| {
            let storage = storage.clone();
            async move {
                while let Some((owner, refresh)) = requests.next().await {
                    if account(auth) != Some(owner) {
                        continue;
                    }
                    let pending = storage.borrow().pending(owner);
                    let initial = (refresh && pending.is_empty()).then_some(&[][..]);
                    for batch in initial.into_iter().chain(pending.chunks(64)) {
                        let Ok(update) = crate::api::achievements::sync_achievements(
                            Some(owner),
                            batch.to_vec(),
                        )
                        .await
                        else {
                            tracing::warn!("Achievement sync pending until the next discovery, reconnect or sign-in");
                            break;
                        };
                        for key in batch {
                            storage.borrow_mut().remove(Some(owner), key);
                        }
                        if account(auth) == Some(owner) {
                            progress.set(update.progress);
                        }
                    }
                }
            }
        }
    });
    use_effect({
        let storage = storage.clone();
        move || {
            if let Some(owner) = account(auth) {
                progress.set(Progress::default());
                storage.borrow_mut().claim(owner);
                queue.send((owner, true));
            } else {
                progress.set(storage.borrow().guest());
            }
        }
    });
    use_hook(move || {
        let window = web_sys::window()?;
        let callback = Closure::new(move |event: Event| {
            let owner = account(auth);
            if event.type_() == "online" {
                if let Some(owner) = owner {
                    queue.send((owner, false));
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
                queue.send((owner, false));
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
