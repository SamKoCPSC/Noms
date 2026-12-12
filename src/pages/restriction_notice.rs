use crate::api::commenting_restrictions::{
    publication_pause, stamp, PostingPause, RestrictionKind,
};
use dioxus::prelude::*;
use uuid::Uuid;

pub(super) type PostingAccess = Resource<Result<Option<PostingPause>, ServerFnError>>;

#[derive(Clone, Copy, Debug, PartialEq)]
pub(super) enum PublishingPause {
    AwaitingDetails,
    Known(PostingPause),
}

impl PublishingPause {
    pub(super) fn details(self) -> Option<PostingPause> {
        match self {
            Self::AwaitingDetails => None,
            Self::Known(pause) => Some(pause),
        }
    }
}

type Subject = (Option<Uuid>, Option<Uuid>);

#[derive(Clone, Copy, Default)]
struct ConfirmedAccess {
    subject: Subject,
    pause: Option<PublishingPause>,
}

impl ConfirmedAccess {
    fn record(&mut self, subject: Subject, response: &Result<Option<PostingPause>, ServerFnError>) {
        if let Ok(pause) = response {
            self.subject = subject;
            self.pause = pause.map(PublishingPause::Known);
        }
    }

    fn deny(&mut self, subject: Subject) {
        self.subject = subject;
        self.pause = Some(PublishingPause::AwaitingDetails);
    }

    fn pause_for(self, subject: Subject) -> Option<PublishingPause> {
        if self.subject == subject {
            self.pause
        } else {
            None
        }
    }
}

#[derive(Clone, Copy)]
pub(super) struct PublicationAccess {
    pub check: PostingAccess,
    confirmed: Signal<ConfirmedAccess>,
    subject: Memo<Subject>,
}

impl PublicationAccess {
    pub fn pause(self) -> Option<PublishingPause> {
        self.confirmed.read().pause_for((self.subject)())
    }

    pub fn subject(self) -> Subject {
        *self.subject.peek()
    }

    pub fn record_denial(mut self, subject: Subject) {
        if self.subject() == subject {
            self.confirmed.write().deny(subject);
            // An in-flight read may predate the denied write. Replace it once.
            self.check.restart();
        }
    }
}

pub(super) fn use_publication_access(
    account: Signal<Option<Uuid>>,
    recipe: Option<Signal<Option<Uuid>>>,
) -> PublicationAccess {
    let mut confirmed = use_signal(ConfirmedAccess::default);
    let subject = use_memo(move || (account(), recipe.and_then(|id| *id.read())));
    let check = use_resource(move || {
        let (user, recipe) = subject();
        async move {
            let response = if user.is_some() {
                publication_pause(user, recipe).await
            } else {
                Ok(None)
            };
            confirmed.write().record((user, recipe), &response);
            response
        }
    });
    PublicationAccess {
        check,
        confirmed,
        subject,
    }
}

fn refresh_if_idle(mut access: PostingAccess) {
    if !access.pending() {
        access.restart();
    }
}

#[component]
pub(super) fn PauseNotice(
    pause: Option<PostingPause>,
    access: PostingAccess,
    kind: RestrictionKind,
) -> Element {
    let message = match (kind, pause) {
        (RestrictionKind::Account, _) => return rsx! {},
        (_, None) => crate::api::commenting_restrictions::PUBLISHING_RESTRICTED.to_owned(),
        (RestrictionKind::Commenting, Some(pause)) => pause.message(),
        (RestrictionKind::Publishing, Some(pause)) => match pause.ends_at {
            Some(end) => format!("Recipe publishing is restricted until {}. You can still save private drafts.", stamp(end)),
            None => "Recipe publishing is restricted until a moderator lifts the restriction. You can still save private drafts.".to_owned(),
        }
    };
    let refresh_label = if kind == RestrictionKind::Commenting {
        "Check commenting access"
    } else {
        "Check publishing access"
    };
    #[cfg(target_arch = "wasm32")]
    use_future(move || async move {
        loop {
            // Recheck early lifts as well as expiry. PostgreSQL decides when posting resumes.
            let delay = pause
                .and_then(|details| details.ends_at)
                .map_or(60_000, |end| {
                    (end - chrono::Utc::now())
                        .num_milliseconds()
                        .clamp(1_000, 60_000) as u32
                });
            gloo_timers::future::TimeoutFuture::new(delay).await;
            refresh_if_idle(access);
        }
    });
    rsx! { div {
        p { role: "status", "{message}" }
        if kind == RestrictionKind::Publishing && matches!(access.read().as_ref(), Some(Err(_))) {
            p { role: "alert", "Couldn’t refresh publishing access. Check again to see if the restriction has been lifted." }
        }
        button { class: "discussion-action", onclick: move |_| refresh_if_idle(access), "{refresh_label}" }
    } }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn expiry_ticks_allow_a_pending_lift_check_to_complete() {
        use std::{cell::Cell, rc::Rc, task::Poll};

        let handle = Rc::new(Cell::new(None::<PostingAccess>));
        let respond = Rc::new(Cell::new(false));
        let mut dom = VirtualDom::new(|| {
            let respond = use_context::<Rc<Cell<bool>>>();
            let access = use_resource(move || {
                let respond = respond.clone();
                std::future::poll_fn(move |_| {
                    if respond.get() {
                        Poll::Ready(Ok(None))
                    } else {
                        Poll::Pending
                    }
                })
            });
            use_context::<Rc<Cell<Option<PostingAccess>>>>().set(Some(access));
            rsx! {}
        })
        .with_root_context(handle.clone())
        .with_root_context(respond.clone());
        dom.rebuild_in_place();
        dom.in_runtime(|| {
            let access = handle.get().unwrap();
            let in_flight = access.task();
            assert!(in_flight.poll_now().is_pending());
            for _ in 0..3 {
                refresh_if_idle(access);
                assert_eq!(access.task(), in_flight);
            }
            respond.set(true);
            assert!(in_flight.poll_now().is_ready());
            assert!(matches!(&*access.peek(), Some(Ok(None))));
        });
    }

    #[test]
    fn denied_publish_stays_blocked_through_failed_refresh_until_confirmed_lift() {
        let subject = (Some(Uuid::from_u128(1)), Some(Uuid::from_u128(2)));
        let mut access = ConfirmedAccess::default();
        access.record(subject, &Ok(None));
        access.deny(subject);
        assert_eq!(
            access.pause_for(subject),
            Some(PublishingPause::AwaitingDetails)
        );
        access.record(subject, &Err(ServerFnError::new("Timed out")));
        assert_eq!(
            access.pause_for(subject),
            Some(PublishingPause::AwaitingDetails)
        );
        access.record(subject, &Ok(None));
        assert_eq!(access.pause_for(subject), None);
    }

    #[test]
    fn failed_check_keeps_the_confirmed_pause_until_a_successful_lift() {
        let user = Some(Uuid::from_u128(1));
        let recipe = Some(Uuid::from_u128(2));
        let pause = PostingPause { ends_at: None };
        for target in [None, recipe] {
            let mut access = ConfirmedAccess::default();
            access.record((user, target), &Ok(Some(pause)));
            assert_eq!(
                access.pause_for((user, target)),
                Some(PublishingPause::Known(pause))
            );
            access.record(
                (user, target),
                &Err(ServerFnError::new("Request timed out")),
            );
            assert_eq!(
                access.pause_for((user, target)),
                Some(PublishingPause::Known(pause))
            );
            assert_eq!(access.pause_for((Some(Uuid::from_u128(3)), target)), None);
            assert_eq!(access.pause_for((user, Some(Uuid::from_u128(4)))), None);
            access.record((user, target), &Ok(None));
            assert_eq!(access.pause_for((user, target)), None);
        }
    }
}
