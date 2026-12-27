mod attempts;

use super::restriction_notice::{PauseNotice, PostingAccess};
use crate::api::commenting_restrictions::{my_posting_pause, RestrictionKind};
use crate::api::comments::{change, recipe_engagement, thread, Change, Comment};
use crate::api::comments::{DiscussionFilter, ThreadQuery};
use crate::components::base::{Avatar, AvatarSize, PageIcon, PageIconKind};
use attempts::{AttemptComposer, AttemptDraft, AttemptPhotos, AttemptTile};
use dioxus::html::ScrollBehavior;
use dioxus::prelude::*;
use std::collections::{HashMap, HashSet};
use uuid::Uuid;

#[derive(Clone, Copy, Debug, Eq, Hash, PartialEq)]
enum Editor {
    New,
    Reply(i64),
    Edit(i64),
}

#[derive(Clone, Copy, Eq, Hash, PartialEq)]
enum Panel {
    Editor(Editor),
    Replies(i64),
    Report(i64),
    NextPage(Option<i64>, i64),
}

#[derive(Clone)]
struct Draft {
    body: String,
    request_id: Uuid,
}

#[derive(Clone, Copy, Eq, Hash, PartialEq)]
enum Save {
    Like(i64),
    Editor(Editor),
    Delete(i64),
    Report(i64),
}

#[derive(Default)]
struct DiscussionState {
    pending: HashSet<Save>,
    failed: HashSet<Save>,
    reported: HashSet<i64>,
    filter: DiscussionFilter,
    most_liked: bool,
    list: bool,
    focus: Option<i64>,
    attempt: Option<AttemptDraft>,
    sharing: bool,
    drafts: HashMap<Editor, Draft>,
    report_reasons: HashMap<i64, String>,
    open: HashSet<Panel>,
    collapsed_threads: HashSet<i64>,
}

impl DiscussionState {
    fn show_newest(&mut self) {
        self.filter = DiscussionFilter::All;
        self.most_liked = false;
    }

    fn toggle(&mut self, panel: Panel) {
        if !self.open.remove(&panel) {
            self.open.insert(panel);
        }
    }

    fn saved(&mut self, editor: Editor, request_id: Uuid) {
        if self
            .drafts
            .get(&editor)
            .is_some_and(|d| d.request_id != request_id)
        {
            return;
        }
        if editor == Editor::New {
            self.show_newest();
        }
        self.drafts.remove(&editor);
        self.open.remove(&Panel::Editor(editor));
        if let Editor::Reply(parent) = editor {
            self.open.insert(Panel::Replies(parent));
        }
    }
}

// Tiles, rows and forms can disappear during a save. Capture the bound account
// before spawning, and only use discussion-owned signals after the await.
#[derive(Clone, Copy)]
struct DiscussionWrites {
    state: Signal<DiscussionState>,
    revision: Signal<u64>,
    account: Signal<Option<Uuid>>,
    recipe: Uuid,
}

fn use_discussion_writes(recipe: Uuid) -> DiscussionWrites {
    DiscussionWrites {
        state: use_context(),
        revision: use_context(),
        account: crate::auth::account_binding::use_form_account(),
        recipe,
    }
}

impl DiscussionWrites {
    fn submit(
        self,
        key: Save,
        action: Change,
        finish: impl FnOnce(&mut DiscussionState, bool) + 'static,
    ) {
        let Self {
            mut state,
            mut revision,
            account,
            recipe,
        } = self;
        {
            let mut data = state.write();
            if !data.pending.insert(key) {
                return;
            }
            data.failed.remove(&key);
        }
        let actor = account();
        dioxus_core::Runtime::current().spawn(revision.origin_scope(), async move {
            let saved = change(actor, recipe, action).await.is_ok();
            let mut data = state.write();
            data.pending.remove(&key);
            if !saved {
                data.failed.insert(key);
            } else if !matches!(key, Save::Report(_)) {
                revision += 1;
            }
            finish(&mut data, saved);
        });
    }

    fn like_disabled(self, id: i64, loaded_revision: u64) -> bool {
        self.state.read().pending.contains(&Save::Like(id)) || loaded_revision != (self.revision)()
    }

    fn toggle_like(self, id: i64, liked: bool, loaded_revision: u64) {
        if !self.like_disabled(id, loaded_revision) {
            self.submit(
                Save::Like(id),
                Change::SetLike { id, liked: !liked },
                |_, _| {},
            );
        }
    }
}

#[component]
pub fn RecipeDiscussionScope(recipe: Uuid, title: String, current: Option<i32>) -> Element {
    let state = use_signal(DiscussionState::default);
    use_context_provider(|| state);
    rsx! { RecipeDiscussion { recipe, title, current } }
}

#[component]
fn RecipeDiscussion(recipe: Uuid, title: String, current: Option<i32>) -> Element {
    let auth = crate::auth::context::use_auth();
    let revision = use_signal(|| 0_u64);
    use_context_provider(|| revision);
    let viewer = auth.current_user_id;
    let mut access = use_resource(move || async move {
        if viewer.is_some() {
            my_posting_pause(viewer).await
        } else {
            Ok(None)
        }
    });
    use_context_provider(|| access);
    let mut state = use_context::<Signal<DiscussionState>>();
    let editor = Panel::Editor(Editor::New);
    let commenting = state.read().open.contains(&editor);
    let posting = access.read();
    let can_reply = auth.is_authenticated && matches!(posting.as_ref(), Some(Ok(None)));
    rsx! {
        section { id: "recipe-discussion", class: "neumo-card recipe-discussion", aria_label: "Recipe discussion",
            header { class: "discussion-heading",
                div { class: "brand-title",
                    PageIcon { kind: PageIconKind::Discussion, compact: true }
                    h2 { "Discussion" }
                }
                if can_reply {
                    div { class: "discussion-tools",
                        button { class: "btn btn-secondary", aria_expanded: commenting,
                            onclick: move |_| state.write().toggle(editor),
                            if commenting { "Cancel comment" } else { "Comment" }
                        }
                        if let Some(version) = current {
                            button { class: "btn btn-primary", aria_haspopup: "dialog",
                                onclick: move |_| {
                                    let mut data = state.write();
                                    data.attempt.get_or_insert_with(|| AttemptDraft::new(version));
                                    data.sharing = true;
                                },
                                attempts::Camera {}
                                "I made this"
                            }
                        }
                    }
                } else if !auth.is_authenticated {
                    a { class: "btn btn-secondary", href: "/login?redirect_uri=/recipes/{recipe}", "Sign in to comment" }
                }
            }
            RecipeEngagementBar { recipe }
            if auth.is_authenticated {
                match posting.as_ref() {
                    Some(Ok(Some(pause))) => rsx! { PauseNotice { key: "{pause.ends_at:?}", pause: Some(*pause), access, kind: RestrictionKind::Commenting } },
                    Some(Ok(None)) => rsx! {
                        if commenting { Composer { recipe, parent: None } }
                        if state.read().sharing {
                            if let Some(version) = current { AttemptComposer { recipe, title, current: version } }
                        }
                    },
                    Some(Err(_)) => rsx! { button { class: "btn", onclick: move |_| access.restart(), "Retry loading commenting access" } },
                    None => rsx! { p { role: "status", "Loading commenting access…" } },
                }
            }
            ThreadPage { recipe, parent: None, depth: 0, after: 0, can_reply }
        }
    }
}

#[component]
fn RecipeEngagementBar(recipe: Uuid) -> Element {
    let auth = crate::auth::context::use_auth();
    let account = crate::auth::account_binding::use_form_account();
    let mut state = use_context::<Signal<DiscussionState>>();
    let discussion_revision = use_context::<Signal<u64>>();
    let mut like_revision = use_signal(|| 0_u64);
    let mut pending = use_signal(|| false);
    let mut failed = use_signal(|| false);
    let mut summary = use_resource(move || {
        let revisions = (discussion_revision(), like_revision());
        async move {
            recipe_engagement(recipe)
                .await
                .map(|data| (revisions, data))
        }
    });
    let result = summary.read();
    let (loaded, data) = match result.as_ref() {
        Some(Ok(value)) => *value,
        Some(Err(_)) => {
            return rsx! {
                button { class: "discussion-action", onclick: move |_| summary.restart(), "Retry loading likes and comment count" }
            }
        }
        None => return rsx! { p { role: "status", "Loading likes and comments…" } },
    };
    let filter = state.read().filter;
    let filters = [
        (
            DiscussionFilter::All,
            "All",
            data.comment_threads + data.attempts,
        ),
        (DiscussionFilter::Comments, "Comments", data.comment_threads),
        (DiscussionFilter::Attempts, "Made this", data.attempts),
    ];
    let comments = if data.comments == 1 {
        "comment"
    } else {
        "comments"
    };
    let likes = if data.likes == 1 { "like" } else { "likes" };
    rsx! {
        div { class: "discussion-actions recipe-engagement", aria_label: "Recipe engagement", role: "group",
            if auth.is_authenticated {
                button { class: "discussion-action discussion-like", aria_pressed: data.liked,
                    aria_label: "Like recipe, {data.likes} {likes}",
                    disabled: pending() || loaded != (discussion_revision(), like_revision()),
                    onclick: move |_| async move {
                        if pending() || loaded != (discussion_revision(), like_revision()) { return; }
                        pending.set(true);
                        failed.set(false);
                        if change(account(), recipe, Change::SetRecipeLike { liked: !data.liked }).await.is_ok() {
                            like_revision += 1;
                        } else {
                            failed.set(true);
                        }
                        pending.set(false);
                    },
                    if data.liked { "♥ Liked recipe" } else { "♡ Like recipe" }
                    " · {data.likes}"
                }
            } else {
                span { class: "discussion-like-count", "{data.likes} recipe {likes}" }
            }
            span { class: "discussion-like-count", "{data.comments} {comments}" }
            span { class: "discussion-like-count", "{data.attempts} made this" }
            if failed() { span { role: "alert", "Could not update your recipe like. Try again." } }
        }
        div { class: "discussion-filters",
            div { class: "discussion-tabs", role: "group", aria_label: "Filter threads",
                for (key, label, count) in filters {
                    button { aria_pressed: filter == key, onclick: move |_| state.write().filter = key,
                        "{label}" span { "{count}" }
                    }
                }
            }
            div { class: "discussion-controls",
                if filter == DiscussionFilter::Attempts {
                    button { class: "discussion-action", onclick: move |_| {
                            let mut data = state.write();
                            data.list = !data.list;
                        },
                        if state.read().list {"Photo grid"} else {"List view"}
                    }
                }
                select { aria_label: "Sort threads", value: if state.read().most_liked { "likes" } else { "new" },
                    onchange: move |e| state.write().most_liked = e.value() == "likes",
                    option {value:"new","Newest"}
                    option {value:"likes","Most liked"}
                }
            }
        }
    }
}

#[component]
fn ThreadPage(
    recipe: Uuid,
    parent: Option<i64>,
    depth: usize,
    after: i64,
    #[props(default)] after_likes: i64,
    can_reply: bool,
) -> Element {
    let revision = use_context::<Signal<u64>>();
    let mut state = use_context::<Signal<DiscussionState>>();
    let page = Panel::NextPage(parent, after);
    let query = if parent.is_none() {
        let data = state.read();
        ThreadQuery {
            filter: data.filter,
            most_liked: data.most_liked,
            after,
            after_likes,
        }
    } else {
        ThreadQuery {
            after,
            ..Default::default()
        }
    };
    let gallery = query.filter == DiscussionFilter::Attempts && !state.read().list;
    // A filter or cursor change must refetch even when Dioxus reuses this
    // component. Typing a draft and switching layouts must not refetch.
    let mut rows = use_resource(use_reactive(
        (&query, &parent, &recipe),
        move |(request, parent, recipe)| {
            let requested_revision = revision();
            async move {
                thread(recipe, parent, request)
                    .await
                    .map(|items| (requested_revision, request, items))
            }
        },
    ));
    let data = rows.read();
    match data.as_ref() {
        None => rsx! { p { role: "status", "Loading comments…" } },
        Some(Err(_)) => {
            rsx! { button { class: "btn", onclick: move |_| rows.restart(), "Retry loading comments" } }
        }
        Some(Ok((_, loaded, _))) if *loaded != query => {
            rsx! { p {role: "status", "Loading comments…"} }
        }
        Some(Ok((loaded_revision, _, items))) => rsx! {
            if items.is_empty() && parent.is_none() && after == 0 { p { class: "discussion-empty", if query.filter == DiscussionFilter::Attempts { "No cooking attempts yet." } else { "No comments yet." } } }
            if gallery {
                div { class:"attempt-grid",
                    for item in items.iter().take(20) {
                        AttemptTile {key:"{item.id}",item:item.clone(),recipe,loaded_revision:*loaded_revision}
                    }
                }
            } else {
                for item in items.iter().take(20) {
                    CommentRow { key: "{item.id}", recipe, item: item.clone(), depth, parent, can_reply, loaded_revision: *loaded_revision }
                }
            }
            if items.len()>20 {
                if state.read().open.contains(&page) {
                    ThreadPage { key: "{items[19].id}-{items[19].like_count}", recipe, parent, depth, after: items[19].id, after_likes: items[19].like_count, can_reply }
                } else {
                    button { class: "btn", onclick: move |_| { state.write().open.insert(page); }, "Load more comments" }
                }
            }
        },
    }
}

#[component]
fn CommentRow(
    recipe: Uuid,
    item: Comment,
    depth: usize,
    parent: Option<i64>,
    loaded_revision: u64,
    #[props(default = true)] can_reply: bool,
) -> Element {
    let auth = crate::auth::context::use_auth();
    let writes = use_discussion_writes(recipe);
    let mut state = writes.state;
    let reply = Panel::Editor(Editor::Reply(item.id));
    let edit = Panel::Editor(Editor::Edit(item.id));
    let replies = Panel::Replies(item.id);
    let expanded = state.read().open.contains(&replies);
    let id = item.id;
    let collapsed = state.read().collapsed_threads.contains(&id);
    let author = item.author.as_deref().unwrap_or("Former member");
    let date = item.created_at.format("%b %-d, %Y · %H:%M UTC");
    let nested = matches!(depth, 1 | 2);
    let liked = item.liked_by_viewer;
    let count = item.like_count;
    let noun = if count == 1 { "like" } else { "likes" };
    let own = auth.is_authenticated && item.author_id == auth.current_user_id;
    rsx! {
        article {
            id: "comment-{id}", class: "discussion-entry",
            class: if depth == 0 { "discussion-root" },
            class: if nested { "discussion-nested" },
            onmounted: move |event| async move {
                if state.peek().focus == Some(id) {
                    state.write().focus = None;
                    let _ = event.scroll_to(ScrollBehavior::Instant).await;
                }
            },
            if depth > 2 {
                if let Some(parent) = parent {
                    a { class: "discussion-parent", href: "#comment-{parent}", "Replying to comment {parent}" }
                }
            }
            header { class: "discussion-byline",
                if item.body.is_some() {
                    span { aria_hidden: "true", Avatar { username: author.to_string(), size: AvatarSize::Small, src: item.avatar_url.clone() } }
                    div {
                        strong { "{author}" }
                        if item.recipe_author { span { class:"attempt-author","Recipe author" } }
                        if item.is_attempt {
                            span {class:"attempt-badge", attempts::Hat {} "Made this"}
                            Link { class: "discussion-version", to: crate::Route::RecipeVersionDetail {id:recipe.to_string(),version_number:item.version_number}, "Version {item.version_number}" }
                        } else { span { class: "discussion-version", "Version {item.version_number}" } }
                        time { datetime: item.created_at.to_rfc3339(), "{date}" }
                    }
                } else {
                    span { class: "discussion-deleted", if item.moderation_hidden { "Comment hidden by moderation" } else { "Comment deleted" } }
                }
                button {
                    class: "discussion-action discussion-toggle discussion-thread-toggle",
                    aria_expanded: !collapsed, aria_controls: "comment-content-{id}",
                    onclick: move |_| {
                        let mut state = state.write();
                        if !state.collapsed_threads.remove(&id) {
                            state.collapsed_threads.insert(id);
                        }
                    },
                    if collapsed { "Expand thread" } else { "Collapse thread" }
                }
            }
            div { id: "comment-content-{id}", hidden: collapsed,
                if let Some(body) = &item.body {
                    p { class: "discussion-body", "{body}" }
                    if !item.photos.is_empty() { AttemptPhotos { photos: item.photos.clone(), author: author.to_string() } }
                }
                div { class: "discussion-actions",
                    if item.body.is_some() {
                        if auth.is_authenticated {
                            button { class: "discussion-action discussion-like", aria_pressed: liked,
                                aria_label: "Like comment, {count} {noun}", disabled: writes.like_disabled(id, loaded_revision),
                                onclick: move |_| writes.toggle_like(id, liked, loaded_revision),
                                if liked { "♥ Liked" } else { "♡ Like" }
                                " · {count}"
                            }
                        } else {
                            span { class: "discussion-like-count", "{count} {noun}" }
                        }
                    }
                    if auth.is_authenticated && can_reply {
                        button { class: "discussion-action", aria_expanded: state.read().open.contains(&reply),
                            onclick: move |_| state.write().toggle(reply), "Reply" }
                    }
                    if item.has_replies {
                        button { class: "discussion-action discussion-toggle", aria_expanded: expanded,
                            onclick: move |_| state.write().toggle(replies),
                            if expanded { "Hide replies" } else { "Show replies" }
                        }
                    }
                    if auth.is_authenticated {
                        if let Some(body) = &item.body {
                            ReportComment { recipe, id, body: body.clone() }
                        }
                    }
                    if own {
                        button { class: "discussion-action", aria_expanded: state.read().open.contains(&edit),
                            onclick: move |_| state.write().toggle(edit), "Edit" }
                        button { class: "discussion-action", disabled: state.read().pending.contains(&Save::Delete(id)),
                            onclick: move |_| writes.submit(Save::Delete(id), Change::Delete { id }, |_, _| {}),
                            "Delete"
                        }
                    }
                }
                if state.read().failed.contains(&Save::Like(id)) {
                    p { role: "alert", "Could not update your like. Try again." }
                }
                if state.read().failed.contains(&Save::Delete(id)) {
                    p { role: "alert", "Could not delete comment." }
                }
                if own && state.read().open.contains(&edit) {
                    if let Some(body) = &item.body {
                        Composer { recipe, edit: Some(id), initial: body.clone() }
                    }
                }
                if auth.is_authenticated && can_reply && state.read().open.contains(&reply) {
                    Composer { recipe, parent: Some(id) }
                }
                if item.has_replies && expanded { ThreadPage { recipe, parent: Some(id), depth: depth+1, after: 0, can_reply } }
            }
        }
    }
}

#[component]
fn ReportComment(recipe: Uuid, id: i64, body: String) -> Element {
    let writes = use_discussion_writes(recipe);
    let mut state = writes.state;
    let panel = Panel::Report(id);
    let open = state.read().open.contains(&panel);
    let reason = state
        .read()
        .report_reasons
        .get(&id)
        .cloned()
        .unwrap_or_default();
    let empty = reason.trim().is_empty();
    let key = Save::Report(id);
    let busy = state.read().pending.contains(&key);
    rsx! {
        if state.read().reported.contains(&id) {
            span { role: "status", "Report received" }
        } else {
            button { class: "discussion-action", aria_expanded: open, disabled: busy,
                onclick: move |_| state.write().toggle(panel), if open { "Cancel report" } else { "Report" }
            }
            if open {
                form { class: "discussion-report", onsubmit: move |event| {
                    event.prevent_default();
                    let action = Change::Report { id, observed_body: body.clone(), reason: state.peek().report_reasons.get(&id).cloned().unwrap_or_default() };
                    writes.submit(key, action, move |data, saved| {
                        if saved {
                            data.report_reasons.remove(&id);
                            data.open.remove(&panel);
                            data.reported.insert(id);
                        }
                    });
                },
                    label { "Reason for reporting"
                        textarea { value: reason, required: true, maxlength: "500", disabled: busy,
                            oninput: move |event| { state.write().report_reasons.insert(id, event.value()); } }
                    }
                    button { class: "btn btn-primary", disabled: busy || empty,
                        r#type: "submit", "Submit report" }
                    if state.read().failed.contains(&key) { p { role: "alert", "Could not submit your report. Check that the comment is still current and try again." } }
                }
            }
        }
    }
}

#[component]
fn Composer(
    recipe: Uuid,
    parent: Option<i64>,
    edit: Option<i64>,
    #[props(default)] initial: String,
) -> Element {
    let editor = match (edit, parent) {
        (Some(id), _) => Editor::Edit(id),
        (_, Some(id)) => Editor::Reply(id),
        _ => Editor::New,
    };
    let writes = use_discussion_writes(recipe);
    let mut state = writes.state;
    let draft = state
        .read()
        .drafts
        .get(&editor)
        .cloned()
        .unwrap_or_else(|| Draft {
            body: initial,
            request_id: Uuid::new_v4(),
        });
    let request_id = draft.request_id;
    let value = draft.body;
    let empty = value.trim().is_empty();
    let key = Save::Editor(editor);
    let busy = state.read().pending.contains(&key);
    let mut access = use_context::<PostingAccess>();
    let label = if edit.is_some() {
        "Edit comment"
    } else if parent.is_some() {
        "Your reply"
    } else {
        "Your comment"
    };
    let submitted = value.clone();
    let submit = move || {
        let body = submitted.clone();
        let action = match editor {
            Editor::Edit(id) => Change::Edit { id, body },
            _ => Change::Publish {
                parent,
                body,
                request_id,
            },
        };
        writes.submit(key, action, move |data, saved| {
            if saved {
                data.saved(editor, request_id);
            } else if edit.is_none() {
                access.restart();
            }
        });
    };
    rsx! {
        form { onsubmit: move |event| { event.prevent_default(); submit() },
            label { "{label}"
                textarea { value: "{value}", maxlength: "2000", required: true, disabled: busy, oninput: move |e| { state.write().drafts.insert(editor, Draft { body: e.value(), request_id: Uuid::new_v4() }); } }
            }
            button { class: "btn btn-primary", r#type: "submit", disabled: busy || empty, if edit.is_some() { "Save changes" } else { "Publish" } }
            if state.read().failed.contains(&key) { p { role: "alert", "Could not save. Your text is still here." } }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::auth::context::AuthContext;

    #[test]
    fn completing_an_earlier_save_preserves_the_newer_reply_draft() {
        let mut state = DiscussionState::default();
        let editor = Editor::Reply(12);
        let panel = Panel::Editor(editor);
        let earlier = Uuid::new_v4();
        let newer = Uuid::new_v4();
        state.open.insert(panel);
        state.drafts.insert(
            editor,
            Draft {
                body: "A second thought".into(),
                request_id: newer,
            },
        );

        state.saved(editor, earlier);

        assert_eq!(state.drafts[&editor].request_id, newer);
        assert_eq!(state.drafts[&editor].body, "A second thought");
        assert!(state.open.contains(&panel));
    }

    #[test]
    fn publishing_the_root_preserves_an_open_nested_reply_and_its_draft() {
        let mut state = DiscussionState::default();
        let pending = Editor::Reply(12);
        let request_id = Uuid::new_v4();
        for editor in [Editor::New, pending] {
            state.drafts.insert(
                editor,
                Draft {
                    body: format!("text for {editor:?}"),
                    request_id,
                },
            );
        }
        for panel in [
            Panel::NextPage(None, 0),
            Panel::Replies(3),
            Panel::Editor(pending),
        ] {
            state.toggle(panel);
        }

        state.saved(Editor::New, request_id);

        assert!(!state.drafts.contains_key(&Editor::New));
        assert_eq!(state.drafts[&pending].body, "text for Reply(12)");
        assert_eq!(state.drafts[&pending].request_id, request_id);
        assert!(state.open.contains(&Panel::NextPage(None, 0)));
        assert!(state.open.contains(&Panel::Replies(3)));
        assert!(state.open.contains(&Panel::Editor(pending)));
    }

    #[test]
    fn report_form_restores_its_reason_when_replies_remount() {
        use dioxus::html::{SerializedFormData, SerializedHtmlEventConverter, SerializedMouseData};
        use std::rc::Rc;

        set_event_converter(Box::new(SerializedHtmlEventConverter));
        let mut dom = VirtualDom::new(|| {
            let auth = use_signal(AuthContext::default);
            use_context_provider(|| auth);
            let revision = use_signal(|| 0_u64);
            use_context_provider(|| revision);
            let mut state = use_signal(DiscussionState::default);
            use_context_provider(|| state);
            let replies = Panel::Replies(1);
            rsx! {
                button { onclick: move |_| state.write().toggle(replies), "Toggle replies" }
                if state.read().open.contains(&replies) {
                    ReportComment { recipe: Uuid::nil(), id: 2, body: "Cooking note" }
                }
            }
        });
        let listener = |mutations: dioxus_core::Mutations, event: &str| {
            mutations
                .edits
                .into_iter()
                .find_map(|edit| match edit {
                    dioxus_core::Mutation::NewEventListener { name, id } if name == event => {
                        Some(id)
                    }
                    _ => None,
                })
                .unwrap()
        };
        let click = |dom: &VirtualDom, id| {
            dom.runtime().handle_event(
                "click",
                Event::new(
                    Rc::new(PlatformEventData::new(Box::new(
                        SerializedMouseData::default(),
                    ))) as Rc<dyn std::any::Any>,
                    true,
                ),
                id,
            );
        };
        let branch = listener(dom.rebuild_to_vec(), "click");
        click(&dom, branch);
        let report = listener(dom.render_immediate_to_vec(), "click");
        click(&dom, report);
        let input = listener(dom.render_immediate_to_vec(), "input");
        let reason = "Unrelated advertising";
        dom.runtime().handle_event(
            "input",
            Event::new(
                Rc::new(PlatformEventData::new(Box::new(SerializedFormData::new(
                    reason.into(),
                    vec![],
                )))) as Rc<dyn std::any::Any>,
                true,
            ),
            input,
        );
        dom.render_immediate_to_vec();
        click(&dom, branch);
        dom.render_immediate_to_vec();
        assert!(!dioxus_ssr::render(&dom).contains("Reason for reporting"));
        click(&dom, branch);
        dom.render_immediate_to_vec();
        let html = dioxus_ssr::render(&dom);
        assert!(
            html.contains("Cancel report") && html.contains(reason),
            "{html}"
        );
    }

    #[test]
    fn like_button_reenables_only_with_the_refreshed_selection() {
        fn row((loaded_revision, liked): (u64, bool)) -> Element {
            let auth = use_signal(|| AuthContext {
                is_authenticated: true,
                current_user_id: Some(Uuid::nil()),
                ..Default::default()
            });
            use_context_provider(|| auth);
            let revision = use_signal(|| 1_u64);
            use_context_provider(|| revision);
            let state = use_signal(DiscussionState::default);
            use_context_provider(|| state);
            let item = Comment {
                id: 12,
                author_id: None,
                author: None,
                body: Some("Cooking note".into()),
                version_number: 1,
                created_at: chrono::Utc::now(),
                moderation_hidden: false,
                is_attempt: false,
                recipe_author: false,
                avatar_url: None,
                photos: vec![],
                has_replies: false,
                like_count: i64::from(liked),
                liked_by_viewer: liked,
            };
            rsx! { CommentRow { recipe: Uuid::nil(), item, depth: 0, parent: None, loaded_revision } }
        }

        for liked in [false, true] {
            for loaded_revision in [0, 1] {
                let mut dom = VirtualDom::new_with_props(row, (loaded_revision, liked));
                dom.rebuild_in_place();
                let html = dioxus_ssr::render(&dom);
                let button = html
                    .split("discussion-action discussion-like")
                    .nth(1)
                    .expect("like button")
                    .split("</button>")
                    .next()
                    .unwrap();
                assert_eq!(
                    button.contains("disabled"),
                    loaded_revision == 0,
                    "{button}"
                );
                assert!(
                    button.contains(&format!("aria-pressed={liked}")),
                    "{button}"
                );
            }
        }
    }

    #[test]
    fn signed_out_reader_sees_nested_context_without_mutation_controls() {
        let mut dom = VirtualDom::new(|| {
            let auth = use_signal(AuthContext::default);
            use_context_provider(|| auth);
            let revision = use_signal(|| 0_u64);
            use_context_provider(|| revision);
            let state = use_signal(DiscussionState::default);
            use_context_provider(|| state);
            let item = Comment {
                id: 12,
                author_id: Some(Uuid::nil()),
                author: Some("Robin".into()),
                body: Some("Used oat milk.".into()),
                version_number: 3,
                created_at: chrono::Utc::now(),
                moderation_hidden: false,
                is_attempt: false,
                recipe_author: false,
                avatar_url: None,
                photos: vec![],
                has_replies: true,
                like_count: 3,
                liked_by_viewer: false,
            };
            rsx! { CommentRow { recipe: Uuid::nil(), item, depth: 4, parent: Some(11), loaded_revision: 0 } }
        });
        dom.rebuild_in_place();
        let html = dioxus_ssr::render(&dom);
        for expected in [
            "Used oat milk.",
            "Version 3",
            "href=\"#comment-11\"",
            "Show replies",
            "3 likes",
        ] {
            assert!(html.contains(expected), "{html}");
        }
        for action in [">Edit<", ">Delete<", ">Reply<"] {
            assert!(!html.contains(action), "{html}");
        }
    }
}
