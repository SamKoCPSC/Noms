//! A cooking attempt is a top-level thread. Photos and the cooked version are
//! fixed on publication, so edits and reports always refer to the same dish.
use super::*;
use crate::api::comments::{AttemptPhoto, MAX_ATTEMPT_PHOTOS};
use crate::api::upload::{discard_upload, UploadResponse};
use crate::components::base::SharedModal;

pub(super) struct AttemptDraft {
    body: String,
    version: i32,
    photos: Vec<UploadResponse>,
    request_id: Uuid,
}

impl AttemptDraft {
    pub(super) fn new(version: i32) -> Self {
        Self {
            body: String::new(),
            version,
            photos: vec![],
            request_id: Uuid::new_v4(),
        }
    }
    fn change(&mut self) -> &mut Self {
        self.request_id = Uuid::new_v4();
        self
    }
}

#[component]
pub(super) fn Camera() -> Element {
    rsx! {
        svg {
            "aria-hidden": "true",
            width: "20",
            height: "20",
            view_box: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "1.8",
            stroke_linejoin: "round",
            path { d: "M3 7h4l2-3h6l2 3h4a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 21 20H3a1.5 1.5 0 0 1-1.5-1.5v-10A1.5 1.5 0 0 1 3 7Z" }
            circle { cx: 12, cy: 13, r: 4 }
        }
    }
}

#[component]
pub(super) fn Hat() -> Element {
    rsx! {
        svg {
            "aria-hidden": "true",
            width: "18",
            height: "18",
            view_box: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            stroke_width: "1.8",
            stroke_linejoin: "round",
            path { d: "M6 16v-3a5 5 0 0 1 1-10 6 6 0 0 1 10 0 5 5 0 0 1 1 10v3M6 16h12v5H6zM12 16v-5M9 16l-1-4M15 16l1-4" }
        }
    }
}

async fn upload(
    account: Option<Uuid>,
    file: dioxus::html::FileData,
) -> Result<UploadResponse, String> {
    #[cfg(target_arch = "wasm32")]
    {
        use dioxus_web::WebFileExt;
        crate::components::base::validate_image_input(&file.name(), file.size())?;
        let photo = file.get_web_file().ok_or("Select this photo again.")?;
        let processed = crate::utils::image_processing_client::process_image(photo)
            .await
            .map_err(|_| "Could not process this photo. Try a different image.")?;
        crate::api::upload::upload_image(
            account,
            processed.full_bytes,
            processed.thumb_bytes,
            "attempt.webp".into(),
            crate::api::upload::UploadPurpose::Recipe,
        )
        .await
        .map_err(|e| crate::components::base::image_upload_error_message(&e, false).to_owned())
    }
    #[cfg(not(target_arch = "wasm32"))]
    {
        let _ = (account, file);
        Err("Select photos in your browser.".into())
    }
}

#[component]
pub(super) fn AttemptComposer(recipe: Uuid, title: String, current: i32) -> Element {
    let mut state = use_context::<Signal<DiscussionState>>();
    let mut revision = use_context::<Signal<u64>>();
    let mut access = use_context::<PostingAccess>();
    let account = crate::auth::account_binding::use_form_account();
    let mut busy = use_signal(|| false);
    let mut error = use_signal(String::new);
    let mut selection = use_signal(|| 0_u32);
    let data = state.read();
    let Some(draft) = data.attempt.as_ref() else {
        return rsx! {};
    };
    let count = draft.photos.len();
    let pending = busy();
    let mut dismiss = move |_| {
        if !busy() {
            state.write().sharing = false
        }
    };
    let submit = move |event: FormEvent| {
        event.prevent_default();
        async move {
            if busy() {
                return;
            }
            let action = {
                let data = state.peek();
                let Some(d) = data.attempt.as_ref() else {
                    return;
                };
                Change::Attempt {
                    body: d.body.clone(),
                    version: d.version,
                    assets: d.photos.iter().map(|p| p.asset_id).collect(),
                    request_id: d.request_id,
                }
            };
            busy.set(true);
            error.set(String::new());
            if change(account(), recipe, action).await.is_ok() {
                let mut data = state.write();
                data.sharing = false;
                data.attempt = None;
                data.show_newest();
                revision += 1;
            } else {
                error.set("Could not share your attempt. Check the version and photos, then try again. Your draft is saved here.".into());
                access.restart();
            }
            busy.set(false);
        }
    };
    rsx! {
        SharedModal {
            aria_labelledby: "attempt-heading",
            focus_selector: "#attempt-note",
            pending,
            on_dismiss: dismiss,
            form {
                class: "modal-card attempt-form",
                onclick: move |e| e.stop_propagation(),
                onsubmit: submit,
                div { class: "attempt-row",
                    h2 { id: "attempt-heading",
                        Hat {}
                        "I made this"
                    }
                    button {
                        class: "discussion-action",
                        r#type: "button",
                        aria_label: "Close",
                        disabled: pending,
                        onclick: move |_| dismiss(()),
                        "✕"
                    }
                }
                p { class: "attempt-title", "{title}" }
                label { class: "attempt-row",
                    "Version you cooked"
                    select {
                        value: "{draft.version}",
                        disabled: pending,
                        onchange: move |e| {
                            if let Ok(version) = e.value().parse() {
                                if let Some(d) = state.write().attempt.as_mut() {
                                    d.change().version = version;
                                }
                            }
                        },
                        for v in (1..=current).rev() {
                            option { value: "{v}",
                                "Version {v}"
                                if v == current {
                                    " · Current"
                                }
                            }
                        }
                    }
                }
                label {
                    "How did it turn out?"
                    textarea {
                        id: "attempt-note",
                        required: true,
                        maxlength: "2000",
                        value: "{draft.body}",
                        disabled: pending,
                        placeholder: "What worked, what changed, or what would you try next time?",
                        oninput: move |e| {
                            if let Some(d) = state.write().attempt.as_mut() {
                                d.change().body = e.value();
                            }
                        },
                    }
                }
                div { class: "attempt-label",
                    strong { "Photos" }
                    small { "Optional · {count} of {MAX_ATTEMPT_PHOTOS}" }
                }
                div { class: "attempt-uploads",
                    for (i, photo) in draft.photos.iter().enumerate() {
                        div { key: "{photo.asset_id}",
                            img {
                                src: "{photo.thumb_url}",
                                alt: "Selected photo {i+1}",
                            }
                            button {
                                r#type: "button",
                                aria_label: "Remove photo {i+1}",
                                disabled: pending,
                                onclick: move |_| {
                                    let mut data = state.write();
                                    if let Some(d) = data.attempt.as_mut().filter(|d| i < d.photos.len()) {
                                        let token = d.change().photos.remove(i).discard_capability;
                                        let actor = account();
                                        spawn(async move {
                                            let _ = discard_upload(actor, token).await;
                                        });
                                    }
                                },
                                "✕"
                            }
                        }
                    }
                    if count < MAX_ATTEMPT_PHOTOS {
                        label { class: "attempt-pick",
                            Camera {}
                            if count == 0 {
                                "Add photos"
                            } else {
                                "Add"
                            }
                            input {
                                key: "{selection}",
                                r#type: "file",
                                multiple: true,
                                disabled: pending,
                                accept: "image/jpeg,image/png,image/webp",
                                aria_label: "Add photos",
                                onchange: move |event| {
                                    let files = event.files();
                                    async move {
                                        if busy() {
                                            return;
                                        }
                                        selection += 1;
                                        error.set(String::new());
                                        if files.len() + count > MAX_ATTEMPT_PHOTOS {
                                            error.set("Choose up to five photos in total.".into());
                                            return;
                                        }
                                        busy.set(true);
                                        for file in files {
                                            match upload(account(), file).await {
                                                Ok(photo) => {
                                                    if let Some(d) = state.write().attempt.as_mut() {
                                                        d.change().photos.push(photo);
                                                    }
                                                }
                                                Err(message) => error.set(message),
                                            }
                                        }
                                        busy.set(false);
                                    }
                                },
                            }
                        }
                    }
                }
                if !error().is_empty() {
                    p { role: "alert", "{error}" }
                }
                div { class: "attempt-row attempt-footer",
                    button {
                        r#type: "button",
                        class: "discussion-action",
                        disabled: pending,
                        onclick: move |_| dismiss(()),
                        "Cancel"
                    }
                    button {
                        r#type: "submit",
                        class: "btn btn-primary",
                        disabled: pending || draft.body.trim().is_empty(),
                        if pending {
                            "Working…"
                        } else {
                            "Share attempt"
                        }
                    }
                }
            }
        }
    }
}

#[component]
pub(super) fn AttemptPhotos(
    photos: Vec<AttemptPhoto>,
    author: String,
    #[props(default)] cover: bool,
) -> Element {
    let mut viewing = use_signal(|| None::<usize>);
    let n = photos.len();
    let limit = if cover { 1 } else { 3 };
    let mode = if cover {
        "cover"
    } else if n == 1 {
        "single"
    } else if n == 2 {
        "pair"
    } else {
        "trio"
    };
    rsx! {
        div { class: "attempt-photos {mode}",
            for (i, p) in photos.iter().enumerate().take(limit) {
                button {
                    aria_label: "Open photo {i+1} of {n} by {author}",
                    onclick: move |_| viewing.set(Some(i)),
                    img {
                        loading: "lazy",
                        src: "{p.thumbnail}",
                        alt: "Cooking attempt by {author}, photo {i+1}",
                    }
                    if cover {
                        span {
                            Camera {}
                            "{n}"
                        }
                    } else if i == 2 && n > 3 {
                        span { "+{n-3}" }
                    }
                }
            }
        }
        if let Some(i) = viewing().filter(|i| *i < n) {
            SharedModal {
                aria_labelledby: "photo-heading",
                focus_selector: "#close-photo",
                on_dismiss: move |_| viewing.set(None),
                div {
                    class: "modal-card attempt-viewer",
                    onclick: move |e| e.stop_propagation(),
                    onkeydown: move |e| match e.key() {
                        Key::ArrowRight => viewing.set(Some((i + 1) % n)),
                        Key::ArrowLeft => viewing.set(Some((i + n - 1) % n)),
                        _ => {}
                    },
                    div { class: "attempt-row",
                        h3 { id: "photo-heading", "Made by {author}" }
                        button {
                            class: "discussion-action",
                            id: "close-photo",
                            aria_label: "Close photo",
                            onclick: move |_| viewing.set(None),
                            "✕"
                        }
                    }
                    img {
                        src: "{photos[i].full}",
                        alt: "Cooking attempt by {author}, photo {i+1}",
                    }
                    if n > 1 {
                        div { class: "attempt-row",
                            button {
                                class: "discussion-action",
                                onclick: move |_| viewing.set(Some((i + n - 1) % n)),
                                "← Previous"
                            }
                            span { role: "status", "{i+1} / {n}" }
                            button {
                                class: "discussion-action",
                                onclick: move |_| viewing.set(Some((i + 1) % n)),
                                "Next →"
                            }
                        }
                    }
                }
            }
        }
    }
}

#[component]
pub(super) fn AttemptTile(item: Comment, recipe: Uuid, loaded_revision: u64) -> Element {
    let mut state = use_context::<Signal<DiscussionState>>();
    let mut revision = use_context::<Signal<u64>>();
    let account = crate::auth::account_binding::use_form_account();
    let mut pending = use_signal(|| false);
    let mut failed = use_signal(|| false);
    let author = item.author.as_deref().unwrap_or("Former member");
    let id = item.id;
    let liked = item.liked_by_viewer;
    rsx! {
        article { class: "attempt-tile",
            if !item.photos.is_empty() {
                AttemptPhotos {
                    photos: item.photos,
                    author: author.to_string(),
                    cover: true,
                }
            } else {
                div { class: "attempt-no-photo",
                    Hat {}
                    "Cooking note"
                }
            }
            div { class: "attempt-caption",
                div { class: "attempt-row",
                    strong { "{author}" }
                    small { "v{item.version_number}" }
                }
                p { "{item.body.as_deref().unwrap_or_default()}" }
                div { class: "attempt-row",
                    if account().is_some() {
                        button {
                            class: "discussion-action discussion-like",
                            aria_pressed: liked,
                            aria_label: "Like attempt, {item.like_count} likes",
                            disabled: pending() || loaded_revision != revision(),
                            onclick: move |_| async move {
                                if pending() || loaded_revision != revision() {
                                    return;
                                }
                                pending.set(true);
                                if change(
                                        account(),
                                        recipe,
                                        Change::SetLike {
                                            id,
                                            liked: !liked,
                                        },
                                    )
                                    .await
                                    .is_ok()
                                {
                                    revision += 1;
                                } else {
                                    failed.set(true);
                                }
                                pending.set(false);
                            },
                            if liked {
                                "♥"
                            } else {
                                "♡"
                            }
                            " {item.like_count}"
                        }
                    } else {
                        span { "♡ {item.like_count}" }
                    }
                    button {
                        class: "discussion-action discussion-toggle",
                        onclick: move |_| {
                            let mut data = state.write();
                            data.focus = Some(id);
                            data.collapsed_threads.remove(&id);
                            data.open.insert(Panel::Replies(id));
                            data.list = true;
                        },
                        "Thread"
                    }
                }
                if failed() {
                    p { role: "alert", "Like failed. Try again." }
                }
            }
        }
    }
}
