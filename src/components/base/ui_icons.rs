//! Crisp inline SVG micro-icons (14–18px UI glyphs) replacing OS-dependent emojis.
use dioxus::prelude::*;

#[component]
pub fn SunIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            circle { cx: "12", cy: "12", r: "4" }
            path { d: "M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" }
        }
    }
}

#[component]
pub fn MoonIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" }
        }
    }
}

#[component]
pub fn UtensilsIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M4 3v7a3 3 0 0 0 6 0V3M7 3v18M16 3v18M16 3c2.5 0 4 2.5 4 6s-1.5 5-4 5" }
        }
    }
}

#[component]
pub fn ClockIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            circle { cx: "12", cy: "12", r: "9" }
            path { d: "M12 7v5l3 2" }
        }
    }
}

#[component]
pub fn FlameIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M12 2c.5 3.5-2 5.5-2 8.5a3 3 0 0 0 6 0c0-1.5-.7-2.8-1.5-3.8C17.2 8.2 19 11 19 14a7 7 0 0 1-14 0c0-4 3-7.5 7-12Z" }
        }
    }
}

#[component]
pub fn HeartIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M12 20.5 4.8 13.7a4.8 4.8 0 0 1 6.8-6.8L12 7.4l.4-.5a4.8 4.8 0 0 1 6.8 6.8L12 20.5Z" }
        }
    }
}

#[component]
pub fn CommentIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M21 12a8 8 0 0 1-8 8H7l-4 2 1.3-3.9A8 8 0 1 1 21 12Z" }
        }
    }
}

#[component]
pub fn SkilletIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            circle { cx: "10", cy: "13", r: "6.5" }
            circle { cx: "10", cy: "13", r: "2" }
            path { d: "M15.2 8.8 21 3" }
        }
    }
}

#[component]
pub fn StarIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z" }
        }
    }
}

#[component]
pub fn BookmarkIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M6 4h12v17l-6-4-6 4V4Z" }
        }
    }
}

#[component]
pub fn CameraIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            path { d: "M4 8a2 2 0 0 1 2-2h2.2l1.5-2h4.6l1.5 2H18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" }
            circle { cx: "12", cy: "13", r: "3.5" }
        }
    }
}

#[component]
pub fn ImageIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            rect { x: "3", y: "5", width: "18", height: "14", rx: "2" }
            circle { cx: "8.5", cy: "10", r: "1.5" }
            path { d: "m21 15-5-5-6 6-2-2-5 5" }
        }
    }
}

#[component]
pub fn LockIcon() -> Element {
    rsx! {
        svg {
            class: "ui-icon",
            view_box: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "2",
            stroke_linecap: "round",
            stroke_linejoin: "round",
            "aria-hidden": "true",
            rect { x: "5", y: "11", width: "14", height: "10", rx: "2" }
            path { d: "M8 11V7a4 4 0 0 1 8 0v4" }
        }
    }
}
