//! Read-only catalog of published artwork. Each card represents one
//! catalog subject, including subjects for which no illustration exists yet.
use super::admin::AdminShell;
use crate::api::artwork::{self, Artwork, Gallery, PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::components::base::SharedModal;
use dioxus::prelude::*;
use uuid::Uuid;

const CATEGORIES: [(&str, &str); 3] = [
    ("ingredient", "Ingredient"),
    ("equipment", "Equipment"),
    ("related_supply", "Supply"),
];
const FILTERS: [(&str, &str); 3] = [
    ("", "All"),
    ("published", "Published"),
    ("missing", "Missing"),
];

fn caption<'a>(values: &[(&str, &'a str)], key: &str) -> &'a str {
    values
        .iter()
        .find(|(v, _)| *v == key)
        .map_or("Other", |(_, label)| label)
}

fn number(n: usize) -> String {
    if n < 1000 {
        return n.to_string();
    }
    format!("{},{:03}", number(n / 1000), n % 1000)
}

fn count(g: &Gallery, status: &str) -> usize {
    match status {
        "published" => g.published,
        "missing" => g.missing,
        _ => g.total,
    }
}

#[derive(Clone, Default, PartialEq)]
struct Filter {
    term: String,
    category: String,
    status: String,
    page: u32,
}

#[component]
pub fn AdminArtwork() -> Element {
    let auth = use_auth();
    rsx! { AdminShell {
        document::Stylesheet { href: asset!("/assets/artwork.css") }
        for actor in auth.current_user_id {
            Library { key:"{actor}", actor }
        }
    }}
}

#[component]
fn Library(actor: Uuid) -> Element {
    let filter = use_signal(Filter::default);
    let result = use_resource(move || {
        let requested = filter();
        let f = requested.clone();
        async move {
            let response = artwork::gallery(actor, f.term, f.category, f.status, f.page).await;
            (requested, response)
        }
    });
    rsx! { LibraryView { filter, result } }
}

type GalleryResource = Resource<(Filter, Result<Gallery, ServerFnError>)>;

const PREVIOUS: &str = "art-page-previous";
const NEXT: &str = "art-page-next";

fn use_pagination(
    mut filter: Signal<Filter>,
    result: GalleryResource,
) -> Callback<(&'static str, u32)> {
    #[cfg(target_arch = "wasm32")]
    let mut pending = use_signal(|| None::<(Filter, &'static str)>);

    // If focus moves away and then returns to the body during loading, the
    // original button no longer owns focus either.
    #[cfg(target_arch = "wasm32")]
    let _focus_listener = use_hook(move || {
        let doc = web_sys::window()?.document()?;
        Some(std::rc::Rc::new(crate::components::base::DomListener::new(
            doc.as_ref(),
            "focusin",
            true,
            move |_| {
                if pending.peek().is_some() {
                    pending.set(None);
                }
            },
        )))
    });

    // The loading state unmounts both buttons. Wait for the matching page to
    // commit, then consume the request even if focus moved or the load failed.
    #[cfg(target_arch = "wasm32")]
    use_effect(move || {
        use wasm_bindgen::JsCast;

        let Some((target, id)) = pending() else {
            return;
        };
        if filter() != target {
            pending.set(None);
            return;
        }
        let response = result.read();
        let Some((_, page)) = response.as_ref().filter(|(key, _)| key == &target) else {
            return;
        };
        pending.set(None);
        let Some(doc) = web_sys::window().and_then(|w| w.document()) else {
            return;
        };
        if page.is_err()
            || !doc.has_focus().unwrap_or(false)
            || doc
                .active_element()
                .is_none_or(|el| el.tag_name() != "BODY")
        {
            return;
        }
        if let Some(button) = doc
            .get_element_by_id(id)
            .filter(|el| el.matches(":enabled").unwrap_or(false))
            .and_then(|el| el.dyn_into::<web_sys::HtmlElement>().ok())
        {
            let _ = button.focus();
        }
    });

    use_callback(move |(id, page): (&'static str, u32)| {
        filter.write().page = page;
        #[cfg(target_arch = "wasm32")]
        {
            let focused = web_sys::window()
                .and_then(|w| w.document())
                .and_then(|doc| doc.active_element())
                .is_some_and(|el| el.id() == id);
            pending.set(focused.then(|| (filter(), id)));
        }
        #[cfg(not(target_arch = "wasm32"))]
        let _ = (id, result);
    })
}

#[component]
fn LibraryView(mut filter: Signal<Filter>, mut result: GalleryResource) -> Element {
    let mut text = use_signal(String::new);
    let mut selected = use_signal(|| None::<Artwork>);
    let go_to_page = use_pagination(filter, result);
    let f = filter();
    // A resource retains its last response while the next request is pending.
    // Only show cards and pagination for the exact filter and page they describe.
    let response = result.read();
    let current = response.as_ref().filter(|(requested, _)| requested == &f);
    // Coverage spans every status and page for the same search and category.
    // Keep the buttons mounted so refreshing the results preserves keyboard focus.
    let summary = response
        .as_ref()
        .filter(|(requested, _)| requested.term == f.term && requested.category == f.category)
        .and_then(|(_, page)| page.as_ref().ok());
    rsx! {
        div {class:"art-library",
            header {
                h1 { class: "brand-title", crate::components::base::PageIcon { kind: crate::components::base::PageIconKind::Artwork, compact: true } span { "Artwork library" } }
                p {"Browse published illustrations and find entries that still need artwork."}
            }
            form {class:"art-search",onsubmit:move|e|{
                e.prevent_default();
                let mut next=filter.write();
                next.term=text().trim().to_owned();
                next.page=0;
            },
                input {r#type:"search",aria_label:"Search artwork",placeholder:"Search names or aliases…",maxlength:200,
                    value:text(),oninput:move|e|text.set(e.value())}
                select { aria_label:"Artwork category", value:f.category.clone(), onchange:move|e|{
                    let mut next=filter.write();
                    next.category=e.value();
                    next.page=0;
                },
                    option {value:"","All categories"}
                    for (value,label) in CATEGORIES {option {value,"{label}"}}
                }
                button {class:"btn btn-primary",r#type:"submit","Search"}
            }
            div { class: "art-summary",
                if let Some(g) = summary {
                    div { class: "art-coverage",
                        strong { "{number(g.published)} of {number(g.total)} illustrated" }
                        progress { value: "{g.published}", max: "{g.total.max(1)}", aria_label: "Published coverage" }
                    }
                }
                div { class: "art-tabs", role: "group", aria_label: "Artwork status",
                    for (status, label) in FILTERS {
                        button {
                            key: "{status}",
                            aria_pressed: f.status == status,
                            onclick: move |_| {
                                let mut next = filter.write();
                                next.status = status.into();
                                next.page = 0;
                            },
                            "{label}"
                            if let Some(g) = summary {
                                span { "{number(count(g, status))}" }
                            }
                        }
                    }
                }
            }
            match current {
                None=>rsx!{p {role:"status","Loading artwork…"}},
                Some((_, Err(_)))=>rsx!{p {role:"alert","Couldn’t load artwork. Check your admin access and try again."}
                    button {class:"btn",onclick:move|_|result.restart(),"Retry"}},
                Some((_, Ok(g)))=>{
                    let total=count(g,&f.status);
                    let start=f.page as usize*PAGE_SIZE;
                    let end=start+g.items.len();
                    rsx!{
                        div {class:"art-paging",
                            span {role:"status",
                                if total>0 && start<total {"{number(start+1)}–{number(end)} of {number(total)}"}else{"No results"}
                                if !f.term.is_empty() {" for “{f.term}”"}
                            }
                            if f!=Filter::default() || !text().is_empty(){
                                button {class:"art-link",onclick:move |_|{text.set(String::new());filter.set(Filter::default());},"Reset filters"}
                            }
                            if total>PAGE_SIZE || f.page>0 {
                                button {
                                    id: PREVIOUS, disabled: f.page == 0,
                                    onclick: move |_| go_to_page.call((PREVIOUS, f.page.saturating_sub(1))),
                                    "← Previous"
                                }
                                button {
                                    id: NEXT, disabled: end >= total,
                                    onclick: move |_| go_to_page.call((NEXT, f.page + 1)),
                                    "Next →"
                                }
                            }
                        }
                        if g.items.is_empty(){
                            div {class:"art-empty",h2 {"No artwork here yet"} p {"Try a different name, category or artwork status."}}
                        } else {
                            div {class:"art-grid",
                                for item in &g.items {
                                    button {class:"art-card", key:"{item.category}-{item.id}",
                                        onclick:{let item=item.clone();move |_|{selected.set(Some(item.clone()));}},
                                        ArtworkImage {svg:item.published.clone()}
                                        span {class:"art-name","{item.label}"}
                                        span {class:"art-kind","{caption(&CATEGORIES,&item.category)}"}
                                        span {class:"art-state","data-state":item.status.clone(),"{caption(&FILTERS,&item.status)}"}
                                    }
                                }
                            }
                        }
                    }
                }
            }
            if let Some(item)=selected(){
                Inspector {item,on_close:move |_|{
                    selected.set(None);
                }}
            }
        }
    }
}

#[component]
fn ArtworkImage(svg: Option<String>) -> Element {
    rsx! {
        span {class:"art-canvas",aria_hidden:"true",
            if let Some(svg)=svg {
                img {alt:"",src:svg_url(&svg)}
            }else{
                svg {view_box:"0 0 48 48", fill:"none",stroke:"currentColor",stroke_width:"2",stroke_linejoin:"round",
                    rect {x:"5",y:"7",width:"38",height:"34",rx:"6"}
                    circle {cx:"16",cy:"18",r:"4"}
                    path {d:"M6 35l11-9 7 5 8-10 11 12"}
                }
            }
        }
    }
}

#[component]
fn Inspector(item: Artwork, on_close: EventHandler<()>) -> Element {
    let label = caption(&CATEGORIES, &item.category);
    let status = caption(&FILTERS, &item.status);
    rsx! {
        SharedModal {
            aria_labelledby: "art-title",
            focus_selector: "#art-close",
            on_dismiss: on_close,
            div {
                class: "modal-card art-inspector",
                onclick: move |e| e.stop_propagation(),
                div { class: "art-heading",
                    div {
                        small { "{label} · {status}" }
                        h2 { id: "art-title", "{item.label}" }
                    }
                    button { id: "art-close", aria_label: "Close artwork",
                        onclick: move |_| on_close.call(()), "×"
                    }
                }
                if let (Some(icon), Some(svg)) = (&item.icon_id, &item.published) {
                    ArtworkImage { svg: Some(svg.clone()) }
                    div { class: "art-sizes",
                        for size in [24, 32, 100] {
                            figure {
                                img { src: svg_url(svg), width: size, height: size, alt: "" }
                                figcaption { "{size} px" }
                            }
                        }
                    }
                    div { class: "art-source",
                        small { "Repository file" }
                        code { "data/vocabulary/icons/{icon}.svg" }
                    }
                } else {
                    p { "No published illustration for this entry." }
                }
                div { class: "art-source",
                    small { "Catalog ID" }
                    code { "{item.id}" }
                }
                if !item.shared.is_empty() {
                    p { "Uses the same file as {item.shared.join(\", \")}." }
                }
                if !item.duplicates.is_empty() {
                    p { "Identical artwork in other files for {item.duplicates.join(\", \")}." }
                }
                if !item.similar.is_empty() {
                    small { "Related names · {item.similar.join(\", \")}" }
                }
            }
        }
    }
}

fn svg_url(svg: &str) -> String {
    format!(
        "data:image/svg+xml,{}",
        percent_encoding::utf8_percent_encode(svg, percent_encoding::NON_ALPHANUMERIC)
    )
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    use std::{cell::Cell, rc::Rc};

    fn gallery(total: usize) -> Gallery {
        Gallery {
            total,
            published: 0,
            missing: total,
            items: (0..total.min(PAGE_SIZE))
                .map(|i| Artwork {
                    category: "related_supply".into(),
                    id: Uuid::from_u128(i as u128),
                    label: format!("Supply {i}"),
                    status: "missing".into(),
                    icon_id: None,
                    published: None,
                    shared: vec![],
                    duplicates: vec![],
                    similar: vec![],
                })
                .collect(),
        }
    }

    #[test]
    fn pending_filter_or_page_hides_previous_cards_and_pagination() {
        type Controls = Rc<Cell<Option<(Signal<Filter>, GalleryResource)>>>;
        let controls = Controls::default();
        let mut dom = VirtualDom::new_with_props(
            |controls: Controls| {
                let filter = use_signal(Filter::default);
                let result = use_resource(std::future::pending);
                controls.set(Some((filter, result)));
                rsx! { LibraryView { filter, result } }
            },
            controls.clone(),
        );
        dom.rebuild_in_place();
        let (mut filter, mut result) = controls.get().unwrap();
        dom.in_runtime(|| result.set(Some((Filter::default(), Ok(gallery(PAGE_SIZE + 1))))));
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        assert!(dioxus_ssr::render(&dom).contains("Next →"));

        let supplies = Filter {
            category: "related_supply".into(),
            ..Filter::default()
        };
        // Hold the original response in place until the new request completes.
        for pending in [
            Filter {
                status: "published".into(),
                ..Filter::default()
            },
            Filter {
                page: 1,
                ..Filter::default()
            },
            Filter {
                term: "apple".into(),
                ..Filter::default()
            },
            supplies.clone(),
        ] {
            let same_scope = pending.category.is_empty() && pending.term.is_empty();
            dom.in_runtime(|| filter.set(pending));
            dom.render_immediate(&mut dioxus_core::NoOpMutations);
            let html = dioxus_ssr::render(&dom);
            assert!(html.contains("Loading artwork"));
            assert!(html.contains("Artwork status"));
            assert!(html.contains("Published") && html.contains("Missing"));
            assert_eq!(html.contains("art-coverage"), same_scope);
            assert!(!html.contains("art-card"));
            assert!(!html.contains("art-paging"));
        }

        dom.in_runtime(|| result.set(Some((supplies, Ok(gallery(16))))));
        dom.render_immediate(&mut dioxus_core::NoOpMutations);
        let html = dioxus_ssr::render(&dom);
        assert_eq!(html.matches("art-card").count(), 16);
        assert!(html.contains("1–16 of 16"));
        assert!(!html.contains("Next →"));
    }
}
