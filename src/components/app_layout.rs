use dioxus::prelude::*;

use crate::auth::refresh::AuthRefresh;
use crate::auth::session_page::SessionPage;
use crate::components::{Footer, Navbar};
use crate::utils::theme::use_theme;

/// Shared application shell: Navbar → page content → Footer.
#[component]
pub fn AppLayout() -> Element {
    let theme = use_theme();
    use_context_provider(|| theme);
    crate::components::active_timer_bar::use_active_timers_provider();
    let route = use_route::<crate::Route>();
    // The hook owns the registrations until this layout unmounts.
    #[cfg(target_arch = "wasm32")]
    let _mobile_viewport = use_hook(|| std::rc::Rc::new(crate::utils::mobile_viewport::mount()));

    rsx! {
        div {
            class: if crate::components::mobile::focused_route(&route) { "app-shell mobile-focused" } else { "app-shell mobile-tabbed" },
            Navbar { theme }
            main {
                class: "main-content bg-gradient-animated",
                AuthRefresh {}
                SessionPage {}
            }
            Footer {}
            crate::components::mobile::MobileNavigation {}
            crate::components::active_timer_bar::ActiveTimerBar { in_modal: false }
            crate::pages::achievement_toast::AchievementToasts {}
        }
    }
}
