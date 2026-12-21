//! One non-modal celebration at a time, outside the route being replaced.
use dioxus::prelude::*;
use noms::achievements::CATALOG;

const UNLOCK_CSS: Asset = asset!("/assets/achievement-toast.css");

#[component]
pub(crate) fn AchievementToasts() -> Element {
    #[cfg(target_arch = "wasm32")]
    let current = {
        use crate::achievement_journal::{account, UnlockQueue};
        let owner = account(use_context::<Signal<crate::auth::context::AuthContext>>());
        let mut notifications = use_context::<Signal<UnlockQueue>>();
        let key = notifications.read().current(owner);
        key.map(|key| {
            (
                key,
                owner.is_some(),
                Callback::new(move |()| {
                    notifications.write().dismiss(owner, key);
                }),
            )
        })
    };
    #[cfg(not(target_arch = "wasm32"))]
    let current = None::<(&'static str, bool, Callback<()>)>;

    rsx! {
        document::Stylesheet { href: UNLOCK_CSS }
        div { class: "unlock-host", role: "status", aria_live: "polite", aria_atomic: "true",
            if let Some((id, signed_in, dismiss)) = current {
                UnlockToast { key: "{id}", id, signed_in, dismiss }
            }
        }
    }
}

#[component]
fn UnlockToast(id: &'static str, signed_in: bool, dismiss: EventHandler<()>) -> Element {
    let Some(item) = CATALOG.iter().find(|item| item.key == id) else {
        return rsx! {};
    };
    let mut hovered = use_signal(|| false);
    let mut focused = use_signal(|| false);
    // The keyed component owns the timer, including cancellation on navigation
    // to the book, manual dismissal or a change of account.
    #[cfg(target_arch = "wasm32")]
    use_resource(move || async move {
        if !hovered() && !focused() {
            gloo_timers::future::TimeoutFuture::new(5_000).await;
            dismiss.call(());
        }
    });

    rsx! {
        div {
            class: "unlock-toast",
            onmouseenter: move |_| hovered.set(true),
            onmouseleave: move |_| hovered.set(false),
            onfocusin: move |_| focused.set(true),
            onfocusout: move |_| focused.set(false),
            div { class: "unlock-medal", aria_hidden: "true",
                svg { view_box: "0 0 100 100",
                    circle { cx: "50", cy: "50", r: "47", path_length: "100" }
                }
                span { class: "unlock-orbit" }
                {super::sticker_book::artwork(item)}
                span { class: "unlock-sparks" }
                span { class: "unlock-check",
                    svg { view_box: "0 0 24 24",
                        path { d: "M5 12l5 5L20 6" }
                    }
                }
            }
            div { class: "unlock-copy",
                span { class: "unlock-label", "Sticker earned" }
                strong { "{item.title}" }
                if signed_in {
                    Link { to: crate::Route::StickerBook {}, onclick: move |_| dismiss.call(()),
                        "View sticker book"
                    }
                } else {
                    a { href: "/login?redirect_uri=%2Fdashboard%2Fstickers", "Sign in to save" }
                }
            }
            button {
                class: "unlock-close", r#type: "button", aria_label: "Dismiss notification",
                onclick: move |_| dismiss.call(()),
                svg { view_box: "0 0 24 24", "aria-hidden": "true", path { d: "M6 6l12 12M18 6 6 18" } }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::rc::Rc;

    #[derive(Clone, PartialEq, Routable)]
    enum TestRoute {
        #[route("/")]
        Preview {},
    }

    #[component]
    fn Preview() -> Element {
        let signed_in = use_context::<bool>();
        rsx! { UnlockToast { id: "three_recipes", signed_in, dismiss: |_| {} } }
    }

    #[test]
    fn notification_uses_catalog_art_and_an_account_appropriate_destination() {
        for signed_in in [false, true] {
            let mut dom = VirtualDom::new(|| {
                rsx! {
                    dioxus::router::components::HistoryProvider {
                        history: |_| Rc::new(dioxus::history::MemoryHistory::with_initial_path("/")) as Rc<dyn History>,
                        Router::<TestRoute> {}
                    }
                }
            }).with_root_context(signed_in);
            dom.rebuild_in_place();
            let html = dioxus_ssr::render(&dom);
            assert!(html.contains("Certified Instant Ramen Chef"));
            assert!(html.contains("100% 100%"));
            assert!(html.contains("Dismiss notification"));
            assert_eq!(html.contains("href=\"/dashboard/stickers\""), signed_in);
            assert_eq!(html.contains("Sign in to save"), !signed_in);
        }
    }
}
