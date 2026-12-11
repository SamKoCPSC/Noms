use crate::api::commenting_restrictions::{
    publication_pause, stamp, PostingPause, RestrictionKind,
};
use dioxus::prelude::*;
use uuid::Uuid;

pub(super) type PostingAccess = Resource<Result<Option<PostingPause>, ServerFnError>>;

#[derive(Clone, Copy, Default)]
struct ConfirmedAccess {
    account: Option<Uuid>,
    recipe: Option<Uuid>,
    pause: Option<PostingPause>,
}

impl ConfirmedAccess {
    fn record(
        &mut self,
        account: Option<Uuid>,
        recipe: Option<Uuid>,
        response: &Result<Option<PostingPause>, ServerFnError>,
    ) {
        if let Ok(pause) = response {
            *self = Self {
                account,
                recipe,
                pause: *pause,
            };
        }
    }

    fn pause_for(self, account: Option<Uuid>, recipe: Option<Uuid>) -> Option<PostingPause> {
        if self.account == account && self.recipe == recipe {
            self.pause
        } else {
            None
        }
    }
}

pub(super) fn use_publication_access(
    account: Signal<Option<Uuid>>,
    recipe: Option<Signal<Option<Uuid>>>,
) -> (PostingAccess, Option<PostingPause>) {
    let mut confirmed = use_signal(ConfirmedAccess::default);
    let recipe_id = move || recipe.and_then(|id| *id.read());
    let access = use_resource(move || {
        let user = account();
        let recipe = recipe_id();
        async move {
            let response = if user.is_some() {
                publication_pause(user, recipe).await
            } else {
                Ok(None)
            };
            confirmed.write().record(user, recipe, &response);
            response
        }
    });
    let pause = confirmed.read().pause_for(account(), recipe_id());
    (access, pause)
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
        if kind == RestrictionKind::Publishing && matches!(access.read().as_ref(), Some(Err(_))) {
            p { role: "alert", "Couldn’t refresh publishing access. Check again to see if the restriction has been lifted." }
        }
        button { class: "discussion-action", onclick: move |_| access.restart(), "{refresh_label}" }
    } }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn failed_check_keeps_the_confirmed_pause_until_a_successful_lift() {
        let user = Some(Uuid::from_u128(1));
        let recipe = Some(Uuid::from_u128(2));
        let pause = PostingPause { ends_at: None };
        for target in [None, recipe] {
            let mut access = ConfirmedAccess::default();
            access.record(user, target, &Ok(Some(pause)));
            assert_eq!(access.pause_for(user, target), Some(pause));
            access.record(user, target, &Err(ServerFnError::new("Request timed out")));
            assert_eq!(access.pause_for(user, target), Some(pause));
            assert_eq!(access.pause_for(Some(Uuid::from_u128(3)), target), None);
            assert_eq!(access.pause_for(user, Some(Uuid::from_u128(4))), None);
            access.record(user, target, &Ok(None));
            assert_eq!(access.pause_for(user, target), None);
        }
    }
}
