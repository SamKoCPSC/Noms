//! Artwork review is separate from publication. Each card represents one
//! catalog subject, including subjects for which no illustration exists yet.
use super::admin::AdminShell;
use crate::api::artwork::{self, Artwork, Change, Gallery, PAGE_SIZE};
use crate::auth::context::use_auth;
use crate::components::base::SharedModal;
use dioxus::html::FileData;
use dioxus::prelude::*;
use uuid::Uuid;

const CATEGORIES: [(&str, &str); 3] = [
    ("ingredient", "Ingredient"),
    ("equipment", "Equipment"),
    ("related_supply", "Supply"),
];
const FILTERS: [(&str, &str); 6] = [
    ("", "All"),
    ("pending", "Needs review"),
    ("approved", "Approved"),
    ("published", "Published"),
    ("missing", "Missing"),
    ("rejected", "Rejected"),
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
        "pending" => g.pending,
        "missing" => g.missing,
        "approved" => g.approved,
        "rejected" => g.rejected,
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
    let mut filter = use_signal(Filter::default);
    let mut text = use_signal(String::new);
    let mut notice = use_signal(String::new);
    let mut selected = use_signal(|| None::<Artwork>);
    let mut result = use_resource(move || {
        let f = filter();
        async move { artwork::gallery(actor, f.term, f.category, f.status, f.page).await }
    });
    let f = filter();
    rsx! {
        div {class:"art-library",
            header {
                h1 {"Artwork library"}
                p {"Browse illustrations, review changes and export approved artwork."}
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
            if !notice().is_empty(){p {class:"art-notice",role:"status","{notice}"}}
            match &*result.read() {
                None=>rsx!{p {role:"status","Loading artwork…"}},
                Some(Err(_))=>rsx!{p {role:"alert","Couldn’t load artwork. Check your admin access and try again."}
                    button {class:"btn",onclick:move|_|result.restart(),"Retry"}},
                Some(Ok(g))=>{
                    let total=count(g,&f.status);
                    let start=f.page as usize*PAGE_SIZE;
                    let end=start+g.items.len();
                    rsx!{
                        div {class:"art-summary",
                            div {class:"art-coverage",
                                strong {"{number(g.covered)} of {number(g.total)} illustrated"}
                                progress {value:"{g.covered}",max:"{g.total.max(1)}",aria_label:"Published coverage"}
                            }
                            div {class:"art-tabs",role:"group",aria_label:"Review status",
                                for (status,label) in FILTERS {
                                    button {aria_pressed:f.status==status,onclick:move |_|{
                                        let mut next=filter.write();next.status=status.into();next.page=0;
                                    }, "{label}" span {"{number(count(g,status))}"}}
                                }
                            }
                        }
                        div {class:"art-paging",
                            span {role:"status",
                                if total>0 && start<total {"{number(start+1)}–{number(end)} of {number(total)}"}else{"No results"}
                                if !f.term.is_empty() {" for “{f.term}”"}
                            }
                            if f!=Filter::default() || !text().is_empty(){
                                button {class:"art-link",onclick:move |_|{text.set(String::new());filter.set(Filter::default());},"Reset filters"}
                            }
                            if total>PAGE_SIZE || f.page>0 {
                                button {disabled:f.page==0,onclick:move |_|filter.write().page-=1,"← Previous"}
                                button {disabled:end>=total,onclick:move |_|filter.write().page+=1,"Next →"}
                            }
                        }
                        if g.items.is_empty(){
                            div {class:"art-empty",h2 {"No artwork here yet"} p {"Try a different name, category or review status."}}
                        } else {
                            div {class:"art-grid",
                                for item in &g.items {
                                    button {class:"art-card", key:"{item.category}-{item.id}",
                                        onclick:{let item=item.clone();move |_|{notice.set(String::new());selected.set(Some(item.clone()));}},
                                        ArtworkImage {svg:item.proposal.as_ref().filter(|_|item.status!="rejected").or(item.published.as_ref()).cloned()}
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
                Inspector {actor,item,on_close:move |message:Option<String>|{
                    selected.set(None);
                    if let Some(message)=message {notice.set(message);result.restart();}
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
                img {alt:"",src:format!("data:image/svg+xml,{}",percent_encoding::utf8_percent_encode(&svg,percent_encoding::NON_ALPHANUMERIC))}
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
fn Inspector(actor: Uuid, item: Artwork, on_close: EventHandler<Option<String>>) -> Element {
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let mut file = use_signal(|| None::<FileData>);
    let mut save = move |change: Change| {
        busy.set(true);
        error.set(String::new());
        spawn(async move {
            let message = match &change {
                Change::Submit { .. } => {
                    "Submitted for review. Find this version under Needs review."
                }
                Change::Decide { approve: true, .. } => {
                    "Approved for export. Published artwork is unchanged."
                }
                Change::Decide { .. } => "Proposal rejected. Published artwork is unchanged.",
            };
            match artwork::review(actor, change).await {
                Ok(()) => on_close.call(Some(message.into())),
                Err(e) => error.set(format!("Couldn’t save the change. {e}")),
            }
            busy.set(false);
        });
    };
    let category = item.category.clone();
    let base = item.base_digest.clone();
    let revision = item.revision;
    let id = item.id;
    rsx! {
        SharedModal {aria_labelledby:"art-title",focus_selector:"#art-close",pending:busy(),
            on_dismiss:move |_|on_close.call(None),
            div {class:"modal-card art-inspector", onclick:move |e|e.stop_propagation(),
                div {class:"art-heading",
                    div {small {"{caption(&CATEGORIES,&item.category)} · {caption(&FILTERS,&item.status)}"}
                        h2 {id:"art-title","{item.label}"}
                    }
                    button {id:"art-close",disabled:busy(),aria_label:"Close artwork",onclick:move |_|on_close.call(None),"×"}
                }
                div {class:"art-compare",
                    div {strong {"Published"}
                        if item.published.is_some(){ ArtworkImage {svg:item.published.clone()} }
                        else {span {class:"art-canvas","No artwork"}}
                    }
                    div {strong {"Proposed"}
                        if item.proposal.is_some(){ ArtworkImage {svg:item.proposal.clone()} }
                        else {span {class:"art-canvas","No proposal"}}
                    }
                }
                if !item.shared.is_empty() {p {"Also used by {item.shared.join(\", \")}. A replacement applies only to this entry."}}
                if !item.duplicates.is_empty() {p {class:"art-notice","Identical artwork found for {item.duplicates.join(\", \")}."}}
                if !item.similar.is_empty() {p {small {"Related names · {item.similar.join(\", \")}"}}}
                if let (Some(revision),Some(digest))=(item.revision,item.digest.clone()){
                    if item.status=="pending" {
                        div {class:"art-actions",
                            for (approve,label) in [(false,"Reject"),(true,"Approve")] {
                                button {class:if approve {"btn btn-primary"}else{"btn btn-secondary"},disabled:busy(),
                                    onclick:{let digest=digest.clone();move |_|save(Change::Decide{revision,digest:digest.clone(),approve})},
                                    "{label}"}
                            }
                        }
                    }
                    if item.status=="approved"{
                        button {class:"btn btn-primary",disabled:busy(),onclick:move |_|{
                            let digest=digest.clone();
                            busy.set(true);
                            spawn(async move{
                                let ok=match artwork::export(actor,revision,digest).await{
                                    Ok(json)=>crate::utils::download::download_file(json,format!("artwork-{id}.json"),"application/json",None).await.is_ok(),
                                    Err(_)=>false,
                                };
                                if !ok {error.set("Export unavailable. Refresh and check this approval.".into())}
                                busy.set(false);
                            });
                        },"Export SVG & mapping"}
                    }
                }
                div {class:"art-upload",
                    label {r#for:"art-file",strong {if item.proposal.is_some() {"Replace proposal"}else{"Submit artwork"}}}
                    small {"SVG · 100 × 100 viewBox · 16 KiB maximum. Every change needs approval."}
                    input {id:"art-file",r#type:"file",accept:".svg,image/svg+xml",disabled:busy(),onchange:move|event|{
                        error.set(String::new()); file.set(None);
                        if let Some(candidate)=event.files().into_iter().next(){
                            if (1..=16384).contains(&candidate.size()){file.set(Some(candidate));}
                            else {error.set("Choose a nonempty SVG up to 16 KiB.".into());}
                        }
                    }}
                    button {class:"btn btn-secondary",disabled:busy()||file().is_none(),onclick:move |_|{
                        let Some(file)=file() else{return};
                        let (category,base)=(category.clone(),base.clone());
                        busy.set(true);
                        spawn(async move{
                            match file.read_string().await {
                                Ok(svg)=>save(Change::Submit{category,id,base,revision,svg}),
                                Err(_)=>{error.set("Unable to read the selected file.".into());busy.set(false);}
                            }
                        });
                    },"Submit for review"}
                }
                if !error().is_empty() {p {role:"alert","{error}"}}
                small {"Approved artwork goes live after it’s added to the repository and seeded."}
            }
        }
    }
}
