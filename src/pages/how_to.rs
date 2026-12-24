use crate::components::base::{PageIcon, PageIconKind, SharedModal};
use crate::components::informational::PageMeta;
use dioxus::prelude::*;

mod chapters;
pub(super) use chapters::CHAPTERS;

const CSS: Asset = asset!("/assets/how-to.css");
const PENGUINI: Asset = asset!("/assets/landing/kitchen-journal/poster.webp");
const GROUPS: &[(&str, &str)] = &[
    ("getting-started", "First steps"),
    ("develop", "Create and develop"),
    ("in-the-kitchen", "Cook and organize"),
    ("community-account", "Share and manage"),
];

#[derive(PartialEq)]
pub(super) struct Chapter {
    pub id: &'static str,
    group: &'static str,
    title: &'static str,
    intro: &'static str,
    icon: PageIconKind,
    pub tasks: &'static [Task],
}

#[derive(PartialEq)]
pub(super) struct Task {
    pub id: &'static str,
    title: &'static str,
    pub body: &'static str,
    shots: &'static [Shot],
}

#[derive(Clone, Copy, PartialEq)]
struct Shot {
    image: Asset,
    size: (u32, u32),
    caption: &'static str,
}

pub(super) fn search_tasks(query: &str) -> Vec<(&'static Chapter, &'static Task)> {
    let term = query.trim().to_lowercase();
    let words: Vec<_> = term.split_whitespace().collect();
    if words.is_empty() {
        return Vec::new();
    }
    let mut matches = Vec::new();
    for chapter in CHAPTERS {
        for task in chapter.tasks {
            let mut text = format!("{} {} {}", chapter.title, task.title, task.body);
            for shot in task.shots {
                text.push(' ');
                text.push_str(shot.caption);
            }
            let text = text.replace("**", "").to_lowercase();
            if words.iter().all(|word| text.contains(word)) {
                matches.push((chapter, task));
            }
        }
    }
    matches
}

#[component]
fn GuideText(text: &'static str) -> Element {
    let parts: Vec<&str> = text.split("**").collect();
    rsx! {
        p {
            for (index, part) in parts.into_iter().enumerate() {
                if !part.is_empty() {
                    if index % 2 == 1 {
                        strong { "{part}" }
                    } else {
                        "{part}"
                    }
                }
            }
        }
    }
}

#[component]
fn GuideSearch() -> Element {
    let mut query = use_signal(String::new);
    let term = query().trim().to_lowercase();
    let matches = search_tasks(&term);
    let count = matches.len();
    rsx! {
        div { class: "guide-search",
            label { r#for: "guide-query", "Find a guide" }
            input { id: "guide-query", r#type: "search", placeholder: "Try “butter”, “draft”, or “offline”",
                value: query(), oninput: move |e| query.set(e.value()) }
            if !term.is_empty() {
                ul { class: "guide-results",
                    for (chapter, task) in matches {
                        li { key: "{task.id}", a { href: "#{task.id}", "{task.title}" } small { "{chapter.title}" } }
                    }
                }
                p { role: "status", if count == 0 { "No matching guides. Try a feature name or a shorter phrase." } else if count == 1 { "1 matching guide" } else { "{count} matching guides" } }
            }
        }
    }
}

#[component]
fn ChapterGuide(chapter: &'static Chapter) -> Element {
    let mut enlarged = use_signal(|| None::<Shot>);
    rsx! {
        details { class: "guide-chapter",
            summary {
                PageIcon { kind: chapter.icon }
                span { strong { role: "heading", aria_level: "3", "{chapter.title}" } small { "{chapter.intro}" } }
                span { class: "guide-chevron", aria_hidden: "true", "⌄" }
            }
            div { class: "guide-reading", id: chapter.id, tabindex: "-1",
                nav { aria_label: "Topics in {chapter.title}",
                    for task in chapter.tasks { a { href: "#{task.id}", "{task.title}" } }
                }
                for task in chapter.tasks {
                    article { key: "{task.id}", id: task.id, tabindex: "-1",
                        h4 { a { href: "#{task.id}", "{task.title}" } }
                        GuideText { text: task.body }
                        for shot in task.shots {
                            figure {
                                button { r#type: "button", class: "guide-shot", aria_label: "Enlarge screenshot: {shot.caption}",
                                    onclick: move |_| enlarged.set(Some(*shot)),
                                    img { src: shot.image, width: "{shot.size.0}", height: "{shot.size.1}", alt: shot.caption, loading: "lazy", decoding: "async" }
                                }
                                figcaption { "{shot.caption}" }
                            }
                        }
                    }
                }
                a { class: "guide-index-link", href: "#contents", "Back to guide contents ↑" }
            }
        }
        if let Some(shot) = enlarged() {
            SharedModal { aria_labelledby: "guide-shot-caption".to_string(), focus_selector: "#guide-close".to_string(), on_dismiss: move |_| enlarged.set(None),
                div { class: "guide-dialog", onclick: move |e| e.stop_propagation(),
                    header { h2 { id: "guide-shot-caption", "{shot.caption}" }
                        button { id: "guide-close", class: "btn btn-secondary", onclick: move |_| enlarged.set(None), "Close" } }
                    div { class: "guide-full-image", img { src: shot.image, alt: shot.caption } }
                }
            }
        }
    }
}

#[component]
pub fn HowTo() -> Element {
    rsx! {
        document::Link { rel: "stylesheet", href: CSS }
        PageMeta { title: "How to use Noms", description: "Illustrated guides to cooking, creating, organizing, and sharing recipes with Noms.", path: "/how-to" }
        div { class: "feature-guide",
            header { class: "guide-hero",
                div {
                    h1 { "How to use Noms" }
                    p { "Find a recipe worth cooking, tweak it until it’s yours, and remember what worked next time. Pick any topic below to see how it works." }
                    div { class: "guide-start",
                        a { class: "btn btn-primary", href: "#cook-first", "Cook your first recipe" }
                        a { class: "btn btn-secondary", href: "#save-first", "Save your first recipe" }
                    }
                }
                img { src: PENGUINI, alt: "", width: "900", height: "800" }
            }
            div { class: "guide-layout",
                aside { id: "contents", tabindex: "-1",
                    nav { aria_label: "Guide contents",
                        h2 { "Guide contents" }
                        for &(id, title) in GROUPS { a { href: "#{id}", "{title}" } }
                        a { href: "#questions", "Troubleshooting" }
                    }
                }
                div { class: "guide-main",
                    GuideSearch {}
                    for &(id, title) in GROUPS {
                        section { class: "guide-group", id, tabindex: "-1",
                            h2 { "{title}" }
                            for chapter in CHAPTERS.iter().filter(|c| c.group == title) {
                                ChapterGuide { key: "{chapter.id}", chapter }
                            }
                        }
                    }
                    section { class: "guide-group", id: "questions", tabindex: "-1",
                        h2 { "Troubleshooting" }
                        nav { class: "guide-faq", aria_label: "Troubleshooting guides",
                            for (id, title) in [("find-draft","Where did my draft go?"),("share-link","Why can’t someone open my recipe?"),("share-collection","Why is a recipe missing from my shared collection?"),("merge-draft","Why am I seeing two versions of a field?"),("missing-images","Where did my imported photo go?"),("json-collection","What if an imported name is already taken?")] {
                                a { href: "#{id}", "{title}" }
                            }
                        }
                    }
                    section { class: "guide-group guide-walks",
                        h2 { "First recipe walkthroughs" }
                        article { id: "cook-first", tabindex: "-1",
                            h3 { "Cook your first recipe" }
                            ol {
                                li { a { href: "/explore", "Explore public recipes" } " and pick something you’d like to make." }
                                li { a { href: "#butter-target", "Scale it to what you have" } " — the cookie example shows how." }
                                li { a { href: "#cooking-mode", "Open cooking mode" } " on your phone and take it one step at a time." }
                            }
                        }
                        article { id: "save-first", tabindex: "-1",
                            h3 { "Save your first recipe" }
                            ol {
                                li { a { href: "/recipes/new", "Open New recipe" } " and sign in if prompted." }
                                li { a { href: "#ingredient-rows", "Add your ingredients" } " and steps — Noms saves your draft automatically." }
                                li { a { href: "#link-inputs", "Link inputs to steps" } " if you want an automatic visual flow diagram." }
                                li { a { href: "#publish", "Review and publish" } " when it’s ready, or come back to the draft from Dashboard later." }
                            }
                        }
                    }
                }
            }
            p { class: "guide-credits",
                a { href: "https://github.com/SamKoCPSC/Noms/blob/main/assets/landing/README.md", "Screenshot photo credits and licenses" }
            }
        }
    }
}
