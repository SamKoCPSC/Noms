//! The shared home for pantry inventory and independent grocery lists.
use crate::components::base::{NavigationArtwork, PageIcon, PageIconKind};
use crate::components::AuthRequired;
use crate::Route;
use dioxus::prelude::*;

#[derive(Clone, Copy, PartialEq, Debug)]
pub(crate) enum KitchenView {
    Pantry,
    Groceries,
    MealPlan,
}

impl KitchenView {
    pub(crate) fn for_route(route: &Route) -> Option<Self> {
        match route {
            Route::Pantry {} | Route::PantryNew {} | Route::PantryDetail { .. } => {
                Some(Self::Pantry)
            }
            Route::GroceryLists {}
            | Route::GroceryListNew {}
            | Route::GroceryListFromPantry { .. }
            | Route::GroceryListFromMealPlan { .. }
            | Route::GroceryListFromMealPlanRange { .. }
            | Route::GroceryListDetail { .. } => Some(Self::Groceries),
            Route::MealPlan { .. } => Some(Self::MealPlan),
            _ => None,
        }
    }
}

/// Dioxus Link computes aria-current from exact URL equality. Section links
/// need explicit selection on descendant routes and legacy URL aliases too.
#[component]
pub(crate) fn SectionLink(
    to: Route,
    class: String,
    current: bool,
    children: Element,
    #[props(default)] on_navigate: EventHandler<()>,
) -> Element {
    let href = router().prefix().unwrap_or_default() + &to.to_string();
    rsx! {
        a {
            href,
            class,
            aria_current: current.then_some("page"),
            onclick: move |event: MouseEvent| {
                // Preserve open-in-new-tab/window, middle click, and native hrefs.
                if !event.modifiers().is_empty()
                    || event.trigger_button() != Some(dioxus::html::input_data::MouseButton::Primary)
                {
                    return;
                }
                event.prevent_default();
                navigator().push(to.clone());
                on_navigate.call(());
            },
            {children}
        }
    }
}

#[component]
pub fn KitchenLayout() -> Element {
    let route = use_route::<Route>();
    let active = KitchenView::for_route(&route);
    // The enclosing session scope resets these destinations on account changes.
    let mut pantry = use_signal(|| Route::Pantry {});
    let mut groceries = use_signal(|| Route::GroceryLists {});
    let mut meal_plan = use_signal(|| Route::MealPlan {
        week: None,
        view: None,
        date: None,
    });
    use_effect(use_reactive(&route, move |route| match route {
        Route::Pantry {} | Route::PantryDetail { .. } => pantry.set(route),
        Route::GroceryLists {} | Route::GroceryListDetail { .. } => groceries.set(route),
        Route::MealPlan { .. } => meal_plan.set(route),
        _ => (),
    }));
    rsx! {
        AuthRequired {
            div { class: "kitchen-workspace",
                header { class: "container kitchen-header",
                    p { class: "kitchen-title brand-title",
                        PageIcon { kind: PageIconKind::Kitchen, compact: true }
                        span { "Kitchen" }
                    }
                    nav { class: "kitchen-views", aria_label: "Kitchen views",
                        for (view, label, icon, destination) in [
                            (KitchenView::Pantry, "Pantry", PageIconKind::Pantry, pantry()),
                            (KitchenView::Groceries, "Grocery lists", PageIconKind::Grocery, groceries()),
                            (KitchenView::MealPlan, "Meal plan", PageIconKind::MealPlan, meal_plan()),
                        ] {
                            SectionLink {
                                to: destination,
                                class: "kitchen-view",
                                current: active == Some(view),
                                NavigationArtwork { kind: Some(icon) }
                                span { "{label}" }
                            }
                        }
                    }
                    p { class: "kitchen-description",
                        match active {
                            Some(KitchenView::Pantry) => "Track what ingredients you have and determine what recipes are available.",
                            Some(KitchenView::Groceries) => "Create a grocery list based on selected recipes.",
                            Some(KitchenView::MealPlan) => "Plan meals across weeks, months, or the full year and generate grocery lists for any date range.",
                            None => "",
                        }
                    }
                }
                Outlet::<Route> {}
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[derive(Clone, PartialEq, Routable)]
    enum ProbeRoute {
        #[route("/probe")]
        SectionProbe {},
    }

    #[component]
    fn SectionProbe() -> Element {
        rsx! {
            SectionLink { to: Route::Pantry {}, class: "selected-section", current: true, "Pantry" }
            SectionLink { to: Route::GroceryLists {}, class: "other-section", current: false, "Grocery lists" }
        }
    }

    #[component]
    fn SectionProbeRoot() -> Element {
        rsx! {
            dioxus::router::components::HistoryProvider {
                history: |_| std::rc::Rc::new(dioxus::history::MemoryHistory::with_initial_path("/probe")) as std::rc::Rc<dyn History>,
                Router::<ProbeRoute> {}
            }
        }
    }

    #[test]
    fn section_links_keep_explicit_selection_when_the_url_is_not_an_exact_match() {
        let mut dom = VirtualDom::new(SectionProbeRoot);
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        let links: Vec<_> = html.split("<a ").skip(1).collect();
        assert_eq!(links.len(), 2);
        assert!(links[0].contains("href=\"/kitchen/pantry\""));
        assert!(links[0].contains("aria-current=\"page\""));
        assert!(!links[1].contains("aria-current"));
    }

    #[test]
    fn old_bookmarks_and_kitchen_entry_resolve_to_canonical_views() {
        for (old, new, view) in [
            ("/kitchen", "/kitchen/pantry", KitchenView::Pantry),
            ("/pantry", "/kitchen/pantry", KitchenView::Pantry),
            ("/pantry/new", "/kitchen/pantry/new", KitchenView::Pantry),
            (
                "/pantry/example",
                "/kitchen/pantry/example",
                KitchenView::Pantry,
            ),
            (
                "/grocery-lists",
                "/kitchen/grocery-lists",
                KitchenView::Groceries,
            ),
            (
                "/grocery-lists/new",
                "/kitchen/grocery-lists/new",
                KitchenView::Groceries,
            ),
            (
                "/grocery-lists/example",
                "/kitchen/grocery-lists/example",
                KitchenView::Groceries,
            ),
        ] {
            let route: Route = old.parse().unwrap();
            assert_eq!(route.to_string(), new, "{old}");
            assert_eq!(route, new.parse().unwrap());
            assert_eq!(KitchenView::for_route(&route), Some(view));
        }
        let meal_plan_alias: Route = "/meal-plan".parse().unwrap();
        assert_eq!(
            meal_plan_alias,
            Route::MealPlan {
                week: None,
                view: None,
                date: None,
            }
        );
        assert_eq!(meal_plan_alias, "/kitchen/meal-plan".parse().unwrap());
        assert_eq!(
            KitchenView::for_route(&meal_plan_alias),
            Some(KitchenView::MealPlan)
        );
        let month_route: Route = "/kitchen/meal-plan?view=month&date=2026-12-01"
            .parse()
            .unwrap();
        assert_eq!(
            month_route,
            Route::MealPlan {
                week: None,
                view: Some("month".into()),
                date: Some("2026-12-01".into()),
            }
        );
        assert_eq!(
            KitchenView::for_route(&month_route),
            Some(KitchenView::MealPlan)
        );
        let range_route: Route =
            "/kitchen/grocery-lists/new/from-meal-plan-range?start=2026-12-01&end=2026-12-31"
                .parse()
                .unwrap();
        assert_eq!(
            range_route,
            Route::GroceryListFromMealPlanRange {
                start: "2026-12-01".into(),
                end: "2026-12-31".into(),
            }
        );
        assert_eq!(
            KitchenView::for_route(&range_route),
            Some(KitchenView::Groceries)
        );
        assert_eq!(KitchenView::for_route(&Route::Dashboard {}), None);
    }
}
