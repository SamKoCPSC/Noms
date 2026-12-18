//! Optional artwork for the currently visible suggestions. Match by catalog
//! identity so reordering or replacing the list cannot move icons between rows.
use std::collections::HashMap;
use uuid::Uuid;

#[cfg(not(target_arch = "wasm32"))]
pub(super) fn use_icons(
    _: &'static str,
    _: bool,
    _: impl Iterator<Item = Uuid>,
) -> HashMap<Uuid, String> {
    HashMap::new()
}

#[cfg(target_arch = "wasm32")]
pub(super) use browser::use_icons;

#[cfg(target_arch = "wasm32")]
mod browser {
    use super::*;
    use dioxus::prelude::*;
    use noms::vocabulary::SuggestionIcon;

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
            let used: std::collections::HashSet<_> = self
                .entries
                .values()
                .filter_map(|e| e.revision.as_ref())
                .collect();
            self.images.retain(|key, _| used.contains(key));
        }
    }

    static CACHE: GlobalSignal<Cache> = Signal::global(Cache::default);

    pub(in crate::components) fn use_icons(
        catalog: &'static str,
        expanded: bool,
        ids: impl Iterator<Item = Uuid>,
    ) -> HashMap<Uuid, String> {
        let mut cache = CACHE.signal();
        let visible: Vec<_> = if expanded { ids.collect() } else { Vec::new() };
        use_resource(use_reactive((&visible,), move |(ids,)| async move {
            if ids.is_empty() {
                return;
            }
            gloo_timers::future::TimeoutFuture::new(120).await;
            let now = js_sys::Date::now();
            let missing: Vec<_> = ids
                .into_iter()
                .filter(|id| {
                    cache
                        .peek()
                        .entries
                        .get(&(catalog, *id))
                        .is_none_or(|e| now - e.checked >= REFRESH_MS)
                })
                .collect();
            if missing.is_empty() {
                return;
            }
            let keys = missing
                .iter()
                .map(Uuid::to_string)
                .collect::<Vec<_>>()
                .join(",");
            let url = format!("/api/vocabulary/icons/{catalog}/{keys}");
            let Ok(response) = gloo_net::http::Request::get(&url).send().await else {
                return;
            };
            if response.status() != 200 {
                return;
            }
            if let Ok(rows) = response.json::<Vec<SuggestionIcon>>().await {
                cache.write().store(catalog, &missing, rows, now);
            }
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
