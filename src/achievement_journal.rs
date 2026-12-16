use chrono::{DateTime, Utc};
use noms::achievements::{discovery_keys, Progress};
use std::collections::BTreeMap;
use uuid::Uuid;

// A key per discovery avoids overwriting other tabs' discoveries. Keep a
// session copy when storage is disabled or full.
#[derive(Default)]
pub(crate) struct Storage {
    memory: BTreeMap<String, DateTime<Utc>>,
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

    fn read(&self, owner: Option<Uuid>, discovery: &str) -> Option<DateTime<Utc>> {
        let key = Self::key(owner, discovery);
        if let Some(date) = self.memory.get(&key) {
            return Some(*date);
        }
        #[cfg(target_arch = "wasm32")]
        return Self::local()?.get_item(&key).ok()??.parse().ok();
        #[cfg(not(target_arch = "wasm32"))]
        None
    }

    pub(crate) fn save(&mut self, owner: Option<Uuid>, discovery: &str, when: DateTime<Utc>) {
        let key = Self::key(owner, discovery);
        #[cfg(target_arch = "wasm32")]
        if let Some(storage) = Self::local() {
            if storage.set_item(&key, &when.to_rfc3339()).is_ok() {
                return;
            }
        }
        self.memory.insert(key, when);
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
            .filter_map(|key| self.read(None, key).map(|date| (date, key)))
            .collect();
        facts.sort_unstable();
        let mut progress = Progress::default();
        for (date, key) in facts {
            progress.discover(key, date);
        }
        progress
    }

    pub(crate) fn pending(&self, owner: Uuid) -> Vec<String> {
        discovery_keys()
            .filter(|key| self.read(Some(owner), key).is_some())
            .map(String::from)
            .collect()
    }

    pub(crate) fn claim(&mut self, owner: Uuid) {
        for key in discovery_keys() {
            if let Some(date) = self.read(None, key) {
                self.save(Some(owner), key, date);
                self.remove(None, key);
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use noms::achievements::{ENTER_VILLAGE, GREETINGS};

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
