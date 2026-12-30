//! Progressive one-shot scroll reveals for the landing page, implemented in Rust/WASM.
//! Elements stay visible by default for SSR, no-JS, print, and reduced-motion visitors.

#[cfg(any(test, target_arch = "wasm32"))]
struct RevealGroup {
    selector: &'static str,
    base: u32,
    step: u32,
    modulo: Option<usize>,
    max: u32,
    flatten_step_on_narrow: bool,
}

#[cfg(any(test, target_arch = "wasm32"))]
const REVEAL_GROUPS: &[RevealGroup] = &[
    RevealGroup {
        selector: ".landing-mission .landing-section-head > *",
        base: 0,
        step: 70,
        modulo: None,
        max: 210,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-community > .landing-section-head > *",
        base: 0,
        step: 70,
        modulo: None,
        max: 140,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-chapter-copy > :is(h2, h3, p)",
        base: 0,
        step: 75,
        modulo: None,
        max: 150,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-feature-descriptions > div",
        base: 0,
        step: 75,
        modulo: None,
        max: 225,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-chapter > .landing-app-window",
        base: 100,
        step: 0,
        modulo: None,
        max: 100,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-cooking-previews > *",
        base: 90,
        step: 85,
        modulo: None,
        max: 175,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-mobile-previews",
        base: 100,
        step: 0,
        modulo: None,
        max: 100,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-feature-previews > .landing-app-window",
        base: 90,
        step: 80,
        modulo: Some(2),
        max: 170,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-trust .landing-section-head > *",
        base: 0,
        step: 70,
        modulo: None,
        max: 140,
        flatten_step_on_narrow: false,
    },
    RevealGroup {
        selector: ".landing-trust-grid > article",
        base: 0,
        step: 90,
        modulo: None,
        max: 180,
        flatten_step_on_narrow: true,
    },
    RevealGroup {
        selector: ".landing-journal-invite > div > *",
        base: 0,
        step: 70,
        modulo: None,
        max: 210,
        flatten_step_on_narrow: false,
    },
];

#[cfg(any(test, target_arch = "wasm32"))]
fn reveal_delay_ms(group: &RevealGroup, index: usize, narrow: bool) -> u32 {
    let effective = group.modulo.map_or(index, |m| index % m);
    let base = if narrow { 0 } else { group.base };
    let step = if narrow && group.flatten_step_on_narrow {
        0
    } else {
        group.step
    };
    base.saturating_add(step.saturating_mul(effective as u32))
        .min(group.max)
}

#[cfg(target_arch = "wasm32")]
pub(super) use browser::{observe, RevealHandle};

#[cfg(target_arch = "wasm32")]
mod browser {
    use super::{reveal_delay_ms, REVEAL_GROUPS};
    use std::cell::RefCell;
    use std::rc::{Rc, Weak};
    use wasm_bindgen::{prelude::*, JsCast};
    use web_sys::{
        Element, HtmlElement, IntersectionObserver, IntersectionObserverEntry,
        IntersectionObserverInit, MediaQueryList, Window,
    };

    pub struct RevealHandle {
        state: Rc<RefCell<RevealState>>,
    }

    impl RevealHandle {
        pub fn dispose(&self) {
            self.state.borrow_mut().dispose();
        }
    }

    struct RevealState {
        pending: Vec<Element>,
        observer: Option<IntersectionObserver>,
        _observer_cb: Option<Closure<dyn FnMut(js_sys::Array)>>,
        motion_query: Option<MediaQueryList>,
        motion_cb: Option<Closure<dyn FnMut()>>,
    }

    impl RevealState {
        fn cleanup_listeners(&mut self) {
            if let (Some(query), Some(cb)) = (self.motion_query.take(), self.motion_cb.take()) {
                let _ = query
                    .remove_event_listener_with_callback("change", cb.as_ref().unchecked_ref());
            }
            if let Some(observer) = self.observer.take() {
                observer.disconnect();
            }
            self._observer_cb = None;
        }

        fn reveal_element(&mut self, target: &Element) {
            let Some(pos) = self.pending.iter().position(|el| el == target) else {
                return;
            };
            let el = self.pending.swap_remove(pos);
            let _ = el.set_attribute("data-reveal", "visible");
            if let Some(observer) = &self.observer {
                observer.unobserve(&el);
            }
            if self.pending.is_empty() {
                self.cleanup_listeners();
            }
        }

        fn reveal_all(&mut self) {
            let nodes = std::mem::take(&mut self.pending);
            for el in nodes {
                let _ = el.set_attribute("data-reveal", "visible");
            }
            self.cleanup_listeners();
        }

        fn dispose(&mut self) {
            self.cleanup_listeners();
            for el in self.pending.drain(..) {
                let _ = el.remove_attribute("data-reveal");
                if let Some(html) = el.dyn_ref::<HtmlElement>() {
                    let _ = html.style().remove_property("--reveal-delay");
                }
            }
        }
    }

    fn collect_targets(root: &Element, narrow: bool) -> Vec<(Element, u32)> {
        let mut seen: Vec<Element> = Vec::new();
        let mut targets = Vec::new();

        for group in REVEAL_GROUPS {
            let Ok(nodes) = root.query_selector_all(group.selector) else {
                continue;
            };
            let mut parent_counts: Vec<(Element, usize)> = Vec::new();
            for i in 0..nodes.length() {
                let Some(node) = nodes.get(i).and_then(|n| n.dyn_into::<Element>().ok()) else {
                    continue;
                };
                if seen.iter().any(|existing| existing == &node) {
                    continue;
                }
                seen.push(node.clone());

                let parent = node.parent_element().unwrap_or_else(|| root.clone());
                let index = if let Some((_, count)) =
                    parent_counts.iter_mut().find(|(p, _)| p == &parent)
                {
                    let current = *count;
                    *count += 1;
                    current
                } else {
                    parent_counts.push((parent, 1));
                    0
                };

                let delay = reveal_delay_ms(group, index, narrow);
                targets.push((node, delay));
            }
        }
        targets
    }

    pub fn observe(root: &Element) -> Option<RevealHandle> {
        let window: Window = web_sys::window()?;
        let reduced_query = window
            .match_media("(prefers-reduced-motion: reduce)")
            .ok()
            .flatten();
        if reduced_query.as_ref().is_some_and(MediaQueryList::matches) {
            return None;
        }
        let narrow = window
            .match_media("(max-width: 760px)")
            .ok()
            .flatten()
            .is_some_and(|m| m.matches());
        let viewport_cutoff = window.inner_height().ok()?.as_f64()?;

        let mut pending = Vec::new();
        for (node, delay) in collect_targets(root, narrow) {
            if node.get_bounding_client_rect().top() < viewport_cutoff {
                continue;
            }
            if delay > 0 {
                if let Some(html) = node.dyn_ref::<HtmlElement>() {
                    let _ = html
                        .style()
                        .set_property("--reveal-delay", &format!("{delay}ms"));
                }
            }
            if node.set_attribute("data-reveal", "pending").is_ok() {
                pending.push(node);
            }
        }

        if pending.is_empty() {
            return None;
        }

        let state = Rc::new(RefCell::new(RevealState {
            pending,
            observer: None,
            _observer_cb: None,
            motion_query: None,
            motion_cb: None,
        }));

        let weak: Weak<RefCell<RevealState>> = Rc::downgrade(&state);
        let observer_cb =
            Closure::<dyn FnMut(js_sys::Array)>::new(move |entries: js_sys::Array| {
                let Some(state) = weak.upgrade() else {
                    return;
                };
                let mut state = state.borrow_mut();
                for item in entries.iter() {
                    let Ok(entry) = item.dyn_into::<IntersectionObserverEntry>() else {
                        continue;
                    };
                    if entry.is_intersecting() || entry.bounding_client_rect().bottom() <= 0.0 {
                        state.reveal_element(&entry.target());
                    }
                }
            });

        let init = IntersectionObserverInit::new();
        init.set_root_margin("0px 0px -6% 0px");
        init.set_threshold(&JsValue::from_f64(0.01));

        let Ok(observer) =
            IntersectionObserver::new_with_options(observer_cb.as_ref().unchecked_ref(), &init)
        else {
            state.borrow_mut().dispose();
            return None;
        };

        {
            let mut borrowed = state.borrow_mut();
            for node in &borrowed.pending {
                observer.observe(node);
            }
            borrowed.observer = Some(observer);
            borrowed._observer_cb = Some(observer_cb);
        }

        if let Some(query) = reduced_query {
            let observed = query.clone();
            let weak = Rc::downgrade(&state);
            let motion_cb = Closure::<dyn FnMut()>::new(move || {
                if !observed.matches() {
                    return;
                }
                if let Some(state) = weak.upgrade() {
                    state.borrow_mut().reveal_all();
                }
            });
            if query
                .add_event_listener_with_callback("change", motion_cb.as_ref().unchecked_ref())
                .is_ok()
            {
                let mut borrowed = state.borrow_mut();
                borrowed.motion_query = Some(query);
                borrowed.motion_cb = Some(motion_cb);
            }
        }

        Some(RevealHandle { state })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn stagger_delays_respect_caps_modulo_and_narrow_flattening() {
        let feature_previews = REVEAL_GROUPS
            .iter()
            .find(|g| g.selector == ".landing-feature-previews > .landing-app-window")
            .unwrap();
        assert_eq!(reveal_delay_ms(feature_previews, 0, false), 90);
        assert_eq!(reveal_delay_ms(feature_previews, 1, false), 170);
        assert_eq!(reveal_delay_ms(feature_previews, 2, false), 90);
        assert_eq!(reveal_delay_ms(feature_previews, 0, true), 0);
        assert_eq!(reveal_delay_ms(feature_previews, 1, true), 80);

        let trust_cards = REVEAL_GROUPS
            .iter()
            .find(|g| g.selector == ".landing-trust-grid > article")
            .unwrap();
        assert_eq!(reveal_delay_ms(trust_cards, 0, false), 0);
        assert_eq!(reveal_delay_ms(trust_cards, 1, false), 90);
        assert_eq!(reveal_delay_ms(trust_cards, 2, false), 180);
        assert_eq!(reveal_delay_ms(trust_cards, 2, true), 0);
    }
}
