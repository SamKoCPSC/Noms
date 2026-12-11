use crate::api::commenting_restrictions::{
    publication_pause, stamp, PostingPause, RestrictionKind,
};
use dioxus::prelude::*;
use uuid::Uuid;

pub(super) type PostingAccess = Resource<Result<Option<PostingPause>, ServerFnError>>;

pub(super) fn use_publication_access(
    account: Signal<Option<Uuid>>,
    recipe: Option<Signal<Option<Uuid>>>,
) -> PostingAccess {
    use_resource(move || {
        let user = account();
        let recipe = recipe.and_then(|id| *id.read());
        async move {
            if user.is_some() {
                publication_pause(user, recipe).await
            } else {
                Ok(None)
            }
        }
    })
}

#[component]
pub(super) fn PauseNotice(
    pause: PostingPause,
    mut access: PostingAccess,
    kind: RestrictionKind,
) -> Element {
    let message = match kind {
        RestrictionKind::Commenting => pause.message(),
        RestrictionKind::Publishing => match pause.ends_at {
            Some(end) => format!("Recipe publishing is restricted until {}. You can still save private drafts.", stamp(end)),
            None => "Recipe publishing is restricted until a moderator lifts the restriction. You can still save private drafts.".to_owned(),
        }
    };
    let refresh_label = match kind {
        RestrictionKind::Commenting => "Check commenting access",
        RestrictionKind::Publishing => "Check publishing access",
    };
    #[cfg(target_arch = "wasm32")]
    use_future(move || async move {
        loop {
            // Recheck early lifts as well as expiry. PostgreSQL decides when posting resumes.
            let delay = pause.ends_at.map_or(60_000, |end| {
                (end - chrono::Utc::now())
                    .num_milliseconds()
                    .clamp(1_000, 60_000) as u32
            });
            gloo_timers::future::TimeoutFuture::new(delay).await;
            access.restart();
        }
    });
    rsx! { div {
        p { role: "status", "{message}" }
        button { class: "discussion-action", onclick: move |_| access.restart(), "{refresh_label}" }
    } }
}
