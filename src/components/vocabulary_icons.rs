//! Optional artwork for the currently visible suggestions. Match by catalog
//! identity so reordering or replacing the list cannot move icons between rows.
use dioxus::prelude::*;
use std::collections::HashMap;
use uuid::Uuid;

#[cfg(not(target_arch = "wasm32"))]
pub(crate) fn use_icons(
    _: &'static str,
    _: bool,
    _: impl Iterator<Item = Uuid>,
) -> HashMap<Uuid, String> {
    HashMap::new()
}

#[cfg(target_arch = "wasm32")]
pub(crate) use browser::use_icons;

/// Prefer an explicit vocabulary identity; otherwise resolve an exact label/alias match.
pub(crate) fn resolve_ingredient_id(
    vocabulary_id: Option<Uuid>,
    name: &str,
    index: Option<&noms::vocabulary::index::SearchIndex>,
) -> Option<Uuid> {
    vocabulary_id.or_else(|| index.and_then(|idx| idx.exact_id(name)))
}

/// Decorative Cozy Sticker icon for a single matched equipment name.
#[component]
pub(crate) fn EquipmentRowIcon(name: String) -> Element {
    let id = noms::equipment::exact_id(&name);
    let icons = use_icons("equipment", id.is_some(), id.into_iter());
    rsx! {
        if let Some(src) = id.and_then(|u| icons.get(&u)) {
            img { class: "vocabulary-icon vocabulary-icon--ingredient", src: src.clone(), alt: "", width: 24, height: 24 }
        }
    }
}

#[cfg(target_arch = "wasm32")]
mod browser {
    use super::*;
    use noms::vocabulary::{SuggestionIcon, SUGGESTION_LIMIT};
    use std::collections::HashSet;

    // Keep the cache bounded even when browsing the entire vocabulary.
    const MAX_ENTRIES: usize = 256;
    const REFRESH_MS: f64 = 60_000.0;
    type Revision = (String, String);

    struct Entry {
        checked: f64,
        revision: Option<Revision>,
    }

    #[derive(Default)]
    struct Cache {
        pending: HashSet<(&'static str, Uuid)>,
        entries: HashMap<(&'static str, Uuid), Entry>,
        images: HashMap<Revision, String>,
    }

    impl Cache {
        fn store(
            &mut self,
            catalog: &'static str,
            ids: &[Uuid],
            rows: Vec<SuggestionIcon>,
            checked: f64,
        ) {
            for &id in ids {
                let key = (catalog, id);
                if self.entries.get(&key).is_some_and(|e| e.checked > checked) {
                    continue;
                }
                let revision = rows.iter().find(|row| row.entry_id == id).map(|row| {
                    let revision = (row.icon_id.clone(), row.digest.clone());
                    self.images.entry(revision.clone()).or_insert_with(|| {
                        let encoded = percent_encoding::utf8_percent_encode(
                            &row.svg,
                            percent_encoding::NON_ALPHANUMERIC,
                        );
                        format!("data:image/svg+xml,{encoded}")
                    });
                    revision
                });
                // Remember successful misses too. A failed request never reaches store.
                self.entries.insert(key, Entry { checked, revision });
            }
            while self.entries.len() > MAX_ENTRIES {
                if let Some(oldest) = self
                    .entries
                    .iter()
                    .min_by(|a, b| a.1.checked.total_cmp(&b.1.checked))
                    .map(|(key, _)| *key)
                {
                    self.entries.remove(&oldest);
                }
            }
            let used: HashSet<_> = self
                .entries
                .values()
                .filter_map(|e| e.revision.as_ref())
                .collect();
            self.images.retain(|key, _| used.contains(key));
        }
    }

    static CACHE: GlobalSignal<Cache> = Signal::global(Cache::default);

    async fn fetch(catalog: &str, ids: &[Uuid]) -> Option<Vec<SuggestionIcon>> {
        let keys = ids
            .iter()
            .map(Uuid::to_string)
            .collect::<Vec<_>>()
            .join(",");
        let url = format!("/api/vocabulary/icons/{catalog}/{keys}");
        let response = gloo_net::http::Request::get(&url).send().await.ok()?;
        if response.status() != 200 {
            return None;
        }
        response.json().await.ok()
    }

    pub(crate) fn use_icons(
        catalog: &'static str,
        expanded: bool,
        ids: impl Iterator<Item = Uuid>,
    ) -> HashMap<Uuid, String> {
        let mut cache = CACHE.signal();
        let mut visible: Vec<_> = if expanded { ids.collect() } else { Vec::new() };
        visible.sort_unstable();
        visible.dedup();
        visible.truncate(MAX_ENTRIES);
        use_resource(use_reactive((&visible,), move |(ids,)| async move {
            if ids.is_empty() {
                return;
            }
            gloo_timers::future::TimeoutFuture::new(120).await;
            let now = js_sys::Date::now();
            let missing: Vec<_> = ids
                .into_iter()
                .filter(|id| {
                    let current = cache.peek();
                    !current.pending.contains(&(catalog, *id))
                        && current
                            .entries
                            .get(&(catalog, *id))
                            .is_none_or(|e| now - e.checked >= REFRESH_MS)
                })
                .collect();
            if missing.is_empty() {
                return;
            }
            // Only the debounce belongs to the field. Once requested, finish
            // the shared batch even if the query changes or the field unmounts.
            cache
                .write()
                .pending
                .extend(missing.iter().map(|id| (catalog, *id)));
            dioxus::core::spawn_forever(async move {
                let batch_size = (SUGGESTION_LIMIT as usize).max(1);
                let mut offset = 0;
                while offset < missing.len() {
                    let end = (offset + batch_size).min(missing.len());
                    let chunk = &missing[offset..end];
                    if let Some(rows) = fetch(catalog, chunk).await {
                        let mut current = cache.write();
                        for id in chunk {
                            current.pending.remove(&(catalog, *id));
                        }
                        current.store(catalog, chunk, rows, js_sys::Date::now());
                        offset = end;
                    } else {
                        let mut current = cache.write();
                        for id in &missing[offset..] {
                            current.pending.remove(&(catalog, *id));
                        }
                        break;
                    }
                }
            });
        }));
        if visible.is_empty() {
            return HashMap::new();
        }
        let current = cache.read();
        visible
            .into_iter()
            .filter_map(|id| {
                let revision = current.entries.get(&(catalog, id))?.revision.as_ref()?;
                Some((id, current.images.get(revision)?.clone()))
            })
            .collect()
    }
}
