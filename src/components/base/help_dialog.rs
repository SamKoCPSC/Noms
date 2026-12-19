//! Reusable contextual help. The trigger stays mounted so SharedModal can
//! restore focus, while examples in the body mount only when help is open.
use super::{feedback::TooltipSurface, SharedModal};
use dioxus::prelude::*;

/// Use a short topic as the title and provide the help content as children.
/// A contextual label distinguishes repeat triggers in a list.
#[component]
pub fn HelpDialog(title: String, label: Option<String>, children: Element) -> Element {
    let mut open = use_signal(|| false);
    let id = use_hook(|| format!("help-{}", uuid::Uuid::new_v4()));
    let heading = format!("{id}-title");
    let label = label.unwrap_or_else(|| title.clone());

    rsx! {
        TooltipSurface { id: id.clone(), description: title.clone(),
            button {
                r#type: "button", class: "help-trigger", aria_label: label,
                aria_haspopup: "dialog", aria_expanded: open(),
                onclick: move |_| open.set(true),
                svg { view_box: "0 0 24 24", width: "20", height: "20", fill: "none",
                    stroke: "currentColor", stroke_width: "2", stroke_linecap: "round", "aria-hidden": "true",
                    circle { cx: "12", cy: "12", r: "9.5" }
                    path { d: "M12 11v5 M12 7.5v.2" }
                }
            }
        }
        if open() {
            SharedModal {
                aria_labelledby: heading.clone(), focus_selector: "#{heading}",
                on_dismiss: move |_| open.set(false),
                div { class: "modal-card help-dialog", onclick: move |event| event.stop_propagation(),
                    h2 { id: heading, tabindex: "-1", "{title}" }
                    div { class: "help-dialog__body", {children} }
                    div { class: "help-dialog__actions",
                        button { r#type: "button", class: "btn btn-primary touch-target",
                            onclick: move |_| open.set(false), "Got it"
                        }
                    }
                }
            }
        }
    }
}
