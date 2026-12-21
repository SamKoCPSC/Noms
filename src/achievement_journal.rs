use crate::auth::context::AuthContext;
use chrono::{DateTime, Utc};
use dioxus::prelude::*;
use noms::achievements::{discovery_keys, Progress, Requirement, CATALOG};
use std::{cell::RefCell, collections::BTreeMap, rc::Rc};
use uuid::Uuid;

/// Only the currently active journal may enqueue or consume a celebration.
/// Keep stable catalog keys so a late timeout cannot dismiss the next sticker.
#[derive(Default)]
pub(crate) struct UnlockQueue {
    owner: Option<Uuid>,
    pending: std::collections::VecDeque<&'static str>,
}

impl UnlockQueue {
    pub(crate) fn reset(&mut self, owner: Option<Uuid>) {
        self.owner = owner;
        self.pending.clear();
    }

    pub(crate) fn push(&mut self, owner: Option<Uuid>, keys: &[String]) {
        if self.owner != owner {
            return;
        }
        for key in keys {
            if let Some(item) = CATALOG.iter().find(|d| d.key == key) {
                if !self.pending.contains(&item.key) {
                    self.pending.push_back(item.key);
                }
            }
        }
    }

    pub(crate) fn synced(
        &mut self,
        owner: Uuid,
        trigger: SyncTrigger,
        batch: &[PendingDiscovery],
        keys: &[String],
    ) {
        if matches!(trigger, SyncTrigger::SignIn) || batch.is_empty() {
            return;
        }
        // A retry can acknowledge both guest claims and new discoveries.
        // Only celebrate awards that a signed-in discovery contributed to.
        for key in keys {
            let Some(item) = CATALOG.iter().find(|d| d.key == key) else {
                continue;
            };
            if batch.iter().any(|entry| {
                !entry.claimed
                    && match item.requirement {
                        Requirement::Once(required) => required == entry.key,
                        Requirement::Collection(required) => required.contains(&entry.key),
                        Requirement::Count(..) => false,
                    }
            }) {
                self.push(Some(owner), std::slice::from_ref(key));
            }
        }
    }

    pub(crate) fn current(&self, owner: Option<Uuid>) -> Option<&'static str> {
        self.pending
            .front()
            .copied()
            .filter(|_| self.owner == owner)
    }

    pub(crate) fn dismiss(&mut self, owner: Option<Uuid>, key: &str) {
        if self.current(owner) == Some(key) {
            self.pending.pop_front();
        }
    }
}

#[derive(Clone, Copy)]
pub(crate) enum SyncTrigger {
    SignIn,
    Reconnect,
    Refresh,
    Discovery,
}

impl SyncTrigger {
    pub(crate) fn batches(
        self,
        pending: &[PendingDiscovery],
    ) -> impl Iterator<Item = &[PendingDiscovery]> {
        // An empty batch fetches prior unlocks even when there is nothing to upload.
        let refresh = !matches!(self, Self::Discovery);
        let initial = (refresh && pending.is_empty()).then_some(&[][..]);
        initial.into_iter().chain(pending.chunks(64))
    }
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum SyncStatus {
    Idle,
    Queued(Uuid),
    Loading(Uuid),
    Ready(Uuid),
    Failed(Uuid),
}

impl SyncStatus {
    /// A queued request will see any recipe already published. A request in
    /// flight may have read the account before publication, so follow it once.
    pub(crate) fn book_refresh(&mut self, owner: Uuid) -> Option<(Uuid, SyncTrigger)> {
        match *self {
            Self::Loading(id) | Self::Ready(id) | Self::Failed(id) if id == owner => {
                *self = Self::Queued(owner);
                Some((owner, SyncTrigger::Refresh))
            }
            _ => None,
        }
    }

    pub(crate) fn finish(&mut self, owner: Uuid, success: bool) {
        // Don't display an older response (or its error) while the book waits
        // for the queued refresh to reach the front of the account's queue.
        if *self != Self::Queued(owner) {
            *self = if success {
                Self::Ready(owner)
            } else {
                Self::Failed(owner)
            };
        }
    }
}

#[derive(Debug, PartialEq, Eq)]
pub(crate) struct PendingDiscovery {
    pub(crate) key: &'static str,
    claimed: bool,
}

pub(crate) fn discovery_ids(batch: &[PendingDiscovery]) -> Vec<String> {
    batch.iter().map(|entry| entry.key.to_owned()).collect()
}

// Keep the origin and timestamp in a single storage value until acknowledgement.
// Unprefixed RFC 3339 values from existing journals are still valid.
const CLAIMED: &str = "guest:";

struct StoredDiscovery {
    when: DateTime<Utc>,
    claimed: bool,
}

// A key per discovery avoids overwriting other tabs' discoveries. Keep a
// session copy when storage is disabled or full.
#[derive(Default)]
pub(crate) struct Storage {
    memory: BTreeMap<String, String>,
}

impl Storage {
    fn key(owner: Option<Uuid>, discovery: &str) -> String {
        let scope = owner.map_or_else(|| "guest".into(), |id| id.to_string());
        format!("noms.achievements.v1.{scope}.{discovery}")
    }

    #[cfg(target_arch = "wasm32")]
    fn local() -> Option<web_sys::Storage> {
        web_sys::window()?.local_storage().ok()?
    }

    fn read(&self, owner: Option<Uuid>, discovery: &str) -> Option<StoredDiscovery> {
        let key = Self::key(owner, discovery);
        let value = self.memory.get(&key).cloned().or_else(|| {
            #[cfg(target_arch = "wasm32")]
            return Self::local()?.get_item(&key).ok()?;
            #[cfg(not(target_arch = "wasm32"))]
            None
        })?;
        let claimed = value.strip_prefix(CLAIMED);
        Some(StoredDiscovery {
            when: claimed.unwrap_or(&value).parse().ok()?,
            claimed: claimed.is_some(),
        })
    }

    pub(crate) fn save(&mut self, owner: Option<Uuid>, discovery: &str, when: DateTime<Utc>) {
        // Repeating an action while its claim is pending must not erase its origin.
        if self.read(owner, discovery).is_some() {
            return;
        }
        self.write(owner, discovery, when.to_rfc3339());
    }

    fn write(&mut self, owner: Option<Uuid>, discovery: &str, value: String) {
        let key = Self::key(owner, discovery);
        #[cfg(target_arch = "wasm32")]
        if let Some(storage) = Self::local() {
            if storage.set_item(&key, &value).is_ok() {
                self.memory.remove(&key);
                return;
            }
        }
        self.memory.insert(key, value);
    }

    pub(crate) fn remove(&mut self, owner: Option<Uuid>, discovery: &str) {
        let key = Self::key(owner, discovery);
        self.memory.remove(&key);
        #[cfg(target_arch = "wasm32")]
        if let Some(storage) = Self::local() {
            let _ = storage.remove_item(&key);
        }
    }

    pub(crate) fn guest(&self) -> Progress {
        let mut facts: Vec<_> = discovery_keys()
            .filter_map(|key| Some((self.read(None, key)?.when, key)))
            .collect();
        facts.sort_unstable();
        let mut progress = Progress::default();
        for (date, key) in facts {
            progress.discover(key, date);
        }
        progress
    }

    pub(crate) fn pending(&self, owner: Uuid) -> Vec<PendingDiscovery> {
        discovery_keys()
            .filter_map(|key| {
                Some(PendingDiscovery {
                    key,
                    claimed: self.read(Some(owner), key)?.claimed,
                })
            })
            .collect()
    }

    pub(crate) fn claim(&mut self, owner: Uuid) {
        for key in discovery_keys() {
            if let Some(guest) = self.read(None, key) {
                self.write(
                    Some(owner),
                    key,
                    format!("{CLAIMED}{}", guest.when.to_rfc3339()),
                );
                self.remove(None, key);
            }
        }
    }
}

pub(crate) fn account(auth: Signal<AuthContext>) -> Option<Uuid> {
    let current = auth.read();
    current.current_user_id.filter(|_| current.is_authenticated)
}

pub(crate) fn use_account_sync(
    auth: Signal<AuthContext>,
    mut progress: Signal<Progress>,
    storage: Rc<RefCell<Storage>>,
    mut notifications: Signal<UnlockQueue>,
    mut request_sync: impl FnMut(Uuid) + 'static,
) {
    // Profile and avatar edits also write to auth. Only an identity change
    // should replace the current journal and start a sign-in sync.
    let signed_in_owner = use_memo(move || account(auth));
    use_effect(move || {
        let identity = signed_in_owner();
        notifications.write().reset(identity);
        if let Some(owner) = identity {
            progress.set(Progress::default());
            storage.borrow_mut().claim(owner);
            request_sync(owner);
        } else {
            progress.set(storage.borrow().guest());
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;
    use noms::achievements::{ENTER_VILLAGE, GREETINGS};

    #[test]
    fn unlocks_are_ordered_and_scoped_to_the_active_journal() {
        let mut queue = UnlockQueue::default();
        let owner = Uuid::new_v4();
        let keys = ["welcome_to_the_village".into(), "meet_the_crew".into()];
        queue.push(None, &keys);
        queue.push(None, &keys);
        assert_eq!(queue.current(None), Some("welcome_to_the_village"));
        queue.dismiss(None, "welcome_to_the_village");
        queue.dismiss(None, "welcome_to_the_village");
        assert_eq!(queue.current(None), Some("meet_the_crew"));
        queue.reset(Some(owner));
        queue.push(None, &keys);
        queue.push(Some(Uuid::new_v4()), &keys);
        assert_eq!(queue.current(Some(owner)), None);
        queue.push(Some(owner), &["unknown".into(), "first_recipe".into()]);
        assert_eq!(queue.current(Some(owner)), Some("first_recipe"));
        assert_eq!(queue.current(None), None);
        queue.reset(None);
        assert_eq!(queue.current(None), None);
    }

    #[test]
    fn only_active_discoveries_and_retries_celebrate_sync_results() {
        let mut queue = UnlockQueue::default();
        let owner = Uuid::new_v4();
        queue.reset(Some(owner));
        let batch = [PendingDiscovery {
            key: ENTER_VILLAGE,
            claimed: false,
        }];
        let keys = ["first_recipe".into(), "welcome_to_the_village".into()];
        queue.synced(owner, SyncTrigger::SignIn, &batch, &keys);
        queue.synced(owner, SyncTrigger::Refresh, &[], &keys);
        queue.synced(owner, SyncTrigger::Discovery, &batch, &[]);
        assert_eq!(queue.current(Some(owner)), None);
        queue.synced(owner, SyncTrigger::Reconnect, &batch, &keys);
        assert_eq!(queue.current(Some(owner)), Some("welcome_to_the_village"));
        queue.dismiss(Some(owner), "welcome_to_the_village");
        assert_eq!(queue.current(Some(owner)), None);
    }

    #[cfg(feature = "server")]
    #[tokio::test]
    async fn book_retry_after_failed_sign_in_saves_guest_sticker_without_replaying_it() {
        use crate::{db::achievements::sync, test_utils::*};

        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let mut journal = Storage::default();
        let mut queue = UnlockQueue::default();
        journal.save(None, ENTER_VILLAGE, Utc::now());
        queue.push(None, &["welcome_to_the_village".into()]);
        queue.dismiss(None, "welcome_to_the_village");
        journal.claim(owner);
        queue.reset(Some(owner));

        let unavailable = sqlx::PgPool::connect_lazy("postgres://localhost/unused").unwrap();
        unavailable.close().await;
        let pending = journal.pending(owner);
        let initial = SyncTrigger::SignIn.batches(&pending).next().unwrap();
        assert!(sync(&unavailable, owner, &discovery_ids(initial))
            .await
            .is_err());
        let mut status = SyncStatus::Loading(owner);
        status.finish(owner, false);

        // Read the journal again, as a book visit after the failure would.
        let (_, trigger) = status.book_refresh(owner).unwrap();
        let pending = journal.pending(owner);
        let batch = trigger.batches(&pending).next().unwrap();
        let update = sync(&pool, owner, &discovery_ids(batch)).await.unwrap();
        assert_eq!(update.newly_unlocked, ["welcome_to_the_village"]);
        for entry in batch {
            journal.remove(Some(owner), entry.key);
        }
        queue.synced(owner, trigger, batch, &update.newly_unlocked);
        assert_eq!(queue.current(Some(owner)), None);
        assert!(journal.pending(owner).is_empty());
        assert!(sync(&pool, owner, &[])
            .await
            .unwrap()
            .progress
            .unlocked_at
            .contains_key("welcome_to_the_village"));
    }

    #[test]
    fn mixed_retries_only_celebrate_stickers_completed_by_signed_in_actions() {
        let owner = Uuid::new_v4();
        let mut journal = Storage::default();
        journal.save(None, ENTER_VILLAGE, Utc::now());
        for key in &GREETINGS[..4] {
            journal.save(None, key, Utc::now());
        }
        journal.claim(owner);
        // Re-entering while the claim is pending must not turn it into a new award.
        journal.save(Some(owner), ENTER_VILLAGE, Utc::now());
        journal.save(Some(owner), GREETINGS[4], Utc::now());
        let pending = journal.pending(owner);
        for trigger in [
            SyncTrigger::Reconnect,
            SyncTrigger::Discovery,
            SyncTrigger::Refresh,
        ] {
            let mut queue = UnlockQueue::default();
            queue.reset(Some(owner));
            queue.synced(
                owner,
                trigger,
                &pending,
                &["welcome_to_the_village".into(), "meet_the_crew".into()],
            );
            assert_eq!(queue.current(Some(owner)), Some("meet_the_crew"));
            queue.dismiss(Some(owner), "meet_the_crew");
            assert_eq!(queue.current(Some(owner)), None);
        }
    }

    #[test]
    fn profile_edits_preserve_progress_but_switching_accounts_resets_and_syncs() {
        use crate::auth::context::UserProfile;

        let mut dom = VirtualDom::new(|| {
            let auth = use_signal(AuthContext::default);
            let progress = use_signal(Progress::default);
            let mut requests = use_signal(Vec::<Uuid>::new);
            provide_context((auth, progress, requests));
            let storage = use_hook(|| Rc::new(RefCell::new(Storage::default())));
            let notifications = use_signal(UnlockQueue::default);
            use_account_sync(auth, progress, storage, notifications, move |owner| {
                requests.write().push(owner)
            });
            rsx! {}
        });
        dom.rebuild_in_place();
        dom.process_events();
        let (mut auth, mut progress, requests) = dom.in_scope(
            ScopeId::APP,
            consume_context::<(Signal<AuthContext>, Signal<Progress>, Signal<Vec<Uuid>>)>,
        );
        let first = Uuid::new_v4();
        let second = Uuid::new_v4();
        let signed_in = |id| AuthContext {
            current_user_id: Some(id),
            is_authenticated: true,
            current_user: Some(UserProfile {
                id,
                username: "chef".into(),
                display_name: "Chef".into(),
                email: "chef@example.test".into(),
                avatar_url: None,
                bio: None,
            }),
            ..Default::default()
        };
        dom.in_runtime(|| auth.set(signed_in(first)));
        dom.process_events();
        assert_eq!(&*requests.peek(), &[first]);

        let mut saved = Progress::default();
        saved.discover(ENTER_VILLAGE, Utc::now());
        dom.in_runtime(|| {
            progress.set(saved.clone());
            auth.write().current_user.as_mut().unwrap().display_name = "Updated name".into();
        });
        dom.process_events();
        assert_eq!(&*progress.peek(), &saved);
        assert_eq!(&*requests.peek(), &[first]);

        dom.in_runtime(|| auth.set(signed_in(second)));
        dom.process_events();
        assert_eq!(*progress.peek(), Progress::default());
        assert_eq!(&*requests.peek(), &[first, second]);
    }

    #[cfg(feature = "server")]
    #[tokio::test]
    async fn book_opened_during_sign_in_refreshes_after_a_delayed_prepublication_snapshot() {
        use crate::{db::achievements::sync, test_utils::*};

        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let mut status = SyncStatus::Loading(owner);
        let delayed = sync(&pool, owner, &[]).await.unwrap();
        create_test_published_recipe(&pool, owner, "My first recipe").await;

        // Open the book before delivering the old response.
        let (account, trigger) = status.book_refresh(owner).expect("one follow-up");
        assert_eq!(account, owner);
        assert!(matches!(trigger, SyncTrigger::Refresh));
        assert!(status.book_refresh(owner).is_none());
        assert!(delayed.progress.unlocked_at.is_empty());
        status.finish(owner, true);
        assert_eq!(status, SyncStatus::Queued(owner));

        status = SyncStatus::Loading(owner);
        let batch = trigger.batches(&[]).next().expect("refresh without waves");
        let fresh = sync(&pool, account, &discovery_ids(batch)).await.unwrap();
        status.finish(account, true);
        assert_eq!(status, SyncStatus::Ready(owner));
        assert!(fresh.progress.unlocked_at.contains_key("first_recipe"));
    }

    #[test]
    fn book_refresh_stays_with_its_owner_and_coalesces_queued_requests() {
        let owner = Uuid::new_v4();
        let mut status = SyncStatus::Idle;
        assert!(status.book_refresh(owner).is_none());
        status = SyncStatus::Loading(owner);
        assert!(status.book_refresh(Uuid::new_v4()).is_none());
        status.finish(owner, false);
        assert_eq!(status, SyncStatus::Failed(owner));
        assert!(status.book_refresh(owner).is_some());
        status.finish(owner, false);
        assert_eq!(status, SyncStatus::Queued(owner));
        assert!(status.book_refresh(owner).is_none());
    }

    #[cfg(feature = "server")]
    #[tokio::test]
    async fn reconnect_restores_unlocks_after_failed_initial_sync_without_discoveries() {
        use crate::{db::achievements::sync, test_utils::*};

        let (_database, pool) = setup_test_db().await;
        let owner = insert_test_user(&pool).await.id;
        let saved = sync(&pool, owner, &[ENTER_VILLAGE.into()]).await.unwrap();
        let pending = Storage::default().pending(owner);
        assert!(pending.is_empty());

        // Simulate an unavailable server on the first request, then reconnect
        // with the same empty journal and the account's previous unlock.
        let unavailable = sqlx::PgPool::connect_lazy("postgres://localhost/unused").unwrap();
        unavailable.close().await;
        let initial = SyncTrigger::SignIn.batches(&pending).next().unwrap();
        assert!(sync(&unavailable, owner, &discovery_ids(initial))
            .await
            .is_err());

        let mut retry = SyncTrigger::Reconnect.batches(&pending);
        let batch = retry.next().expect("reconnect must fetch account progress");
        let restored = sync(&pool, owner, &discovery_ids(batch)).await.unwrap();
        assert_eq!(restored.progress, saved.progress);
        assert!(restored.newly_unlocked.is_empty());
        assert!(retry.next().is_none());
    }

    #[test]
    fn discovery_and_reconnect_use_pending_batches_without_an_extra_request() {
        assert_eq!(SyncTrigger::Refresh.batches(&[]).count(), 1);
        assert_eq!(SyncTrigger::Discovery.batches(&[]).count(), 0);
        let pending = [PendingDiscovery {
            key: ENTER_VILLAGE,
            claimed: false,
        }];
        for trigger in [
            SyncTrigger::Discovery,
            SyncTrigger::Reconnect,
            SyncTrigger::Refresh,
        ] {
            assert!(trigger.batches(&pending).eq([pending.as_slice()]));
        }
    }

    #[test]
    fn guest_progress_is_reconstructed_and_retries_belong_to_one_account() {
        let mut journal = Storage::default();
        let first = Uuid::new_v4();
        let second = Uuid::new_v4();
        let earlier = Utc::now();
        let later = earlier + chrono::Duration::minutes(10);
        journal.save(None, ENTER_VILLAGE, earlier);
        for key in GREETINGS {
            journal.save(None, key, later);
        }
        journal.save(None, "recipes_created", later);
        let guest = journal.guest();
        assert_eq!(guest.unlocked_at["welcome_to_the_village"], earlier);
        assert_eq!(guest.unlocked_at["meet_the_crew"], later);
        assert!(guest.counts.is_empty());
        journal.claim(first);
        assert_eq!(journal.guest(), Progress::default());
        journal.claim(second);
        assert!(journal.pending(second).is_empty());
        assert_eq!(journal.pending(first).len(), 6);
        journal.remove(Some(first), ENTER_VILLAGE);
        assert_eq!(journal.pending(first).len(), 5);
    }
}
