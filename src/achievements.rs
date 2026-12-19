//! Shared rules for account and guest achievements. Keys are persistent identifiers.
use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, BTreeSet};

pub const ENTER_VILLAGE: &str = "village.enter";
pub const GREETINGS: &[&str] = &[
    "village.wave.penguini",
    "village.wave.cattatouille",
    "village.wave.pandacotta",
    "village.wave.terrimisu",
    "village.wave.owlfredo",
];

/// Only these kinds of progress can be credited by the server's domain code.
#[derive(Clone, Copy, Debug, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Metric {
    RecipesCreated,
}

impl Metric {
    pub fn key(self) -> &'static str {
        match self {
            Self::RecipesCreated => "recipes_created",
        }
    }
}

#[derive(Debug)]
pub enum Requirement {
    Once(&'static str),
    Collection(&'static [&'static str]),
    Count(Metric, u64),
}

#[derive(Debug)]
pub struct Definition {
    pub key: &'static str,
    pub title: &'static str,
    pub requirement: Requirement,
}

pub const CATALOG: &[Definition] = &[
    Definition {
        key: "welcome_to_the_village",
        title: "Welcome to the Village",
        requirement: Requirement::Once(ENTER_VILLAGE),
    },
    Definition {
        key: "meet_the_crew",
        title: "Meet the Crew",
        requirement: Requirement::Collection(GREETINGS),
    },
    Definition {
        key: "first_recipe",
        title: "Licensed to Boil Water",
        requirement: Requirement::Count(Metric::RecipesCreated, 1),
    },
    Definition {
        key: "three_recipes",
        title: "Certified Instant Ramen Chef",
        requirement: Requirement::Count(Metric::RecipesCreated, 3),
    },
];

/// This is the entire client write allowlist. A counter or an achievement key
/// can never be submitted as a discovery.
pub fn discovery_keys() -> impl Iterator<Item = &'static str> {
    CATALOG
        .iter()
        .flat_map(|item| match &item.requirement {
            Requirement::Once(key) => std::slice::from_ref(key),
            Requirement::Collection(keys) => *keys,
            Requirement::Count(..) => &[],
        })
        .copied()
}

pub fn is_discovery(key: &str) -> bool {
    discovery_keys().any(|allowed| allowed == key)
}

#[derive(Default, Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Progress {
    pub discoveries: BTreeSet<String>,
    pub counts: BTreeMap<String, u64>,
    pub unlocked_at: BTreeMap<String, DateTime<Utc>>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct Update {
    pub progress: Progress,
    pub newly_unlocked: Vec<String>,
}

impl Progress {
    /// Completed units and goal, including partial collection progress.
    pub fn units(&self, definition: &Definition) -> (u64, u64) {
        let (current, goal) = match definition.requirement {
            Requirement::Once(key) => (u64::from(self.discoveries.contains(key)), 1),
            Requirement::Collection(keys) => (
                keys.iter()
                    .filter(|&&key| self.discoveries.contains(key))
                    .count() as u64,
                keys.len() as u64,
            ),
            Requirement::Count(metric, goal) => {
                (self.counts.get(metric.key()).copied().unwrap_or(0), goal)
            }
        };
        if self.unlocked_at.contains_key(definition.key) {
            (goal, goal)
        } else {
            (current.min(goal), goal)
        }
    }

    /// The same evaluation runs on guest discoveries and trusted database facts.
    pub fn evaluate(&mut self, now: DateTime<Utc>) -> Vec<String> {
        let mut unlocked = Vec::new();
        for definition in CATALOG {
            if self.unlocked_at.contains_key(definition.key) {
                continue;
            }
            let (current, goal) = self.units(definition);
            if current >= goal {
                self.unlocked_at.insert(definition.key.into(), now);
                unlocked.push(definition.key.into());
            }
        }
        unlocked
    }

    pub fn discover(&mut self, key: &str, now: DateTime<Utc>) -> Vec<String> {
        if is_discovery(key) && self.discoveries.insert(key.into()) {
            self.evaluate(now)
        } else {
            Vec::new()
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn achievement_catalog_and_client_boundary() {
        let mut ids = BTreeSet::new();
        for def in CATALOG {
            assert!(ids.insert(def.key));
            assert!(!is_discovery(def.key));
            assert!(Progress::default().units(def).1 > 0);
            if let Requirement::Collection(keys) = def.requirement {
                assert_eq!(keys.iter().collect::<BTreeSet<_>>().len(), keys.len());
            }
        }
        assert!(!is_discovery(Metric::RecipesCreated.key()));
        assert!(!is_discovery("village.wave.unknown"));
    }

    #[test]
    fn achievement_progress_is_distinct_and_permanent() {
        let mut p = Progress::default();
        let t = Utc::now();
        assert_eq!(p.discover(ENTER_VILLAGE, t), ["welcome_to_the_village"]);
        assert!(p.discover(ENTER_VILLAGE, t).is_empty());
        for key in &GREETINGS[..4] {
            assert!(p.discover(key, t).is_empty());
        }
        assert!(p.discover(GREETINGS[0], t).is_empty());
        assert_eq!(p.units(&CATALOG[1]), (4, 5));
        assert_eq!(p.discover(GREETINGS[4], t), ["meet_the_crew"]);
    }

    #[test]
    fn recipe_milestones_share_a_counter_and_unlock_once_in_order() {
        let mut progress = Progress::default();
        let first = CATALOG
            .iter()
            .find(|def| def.key == "first_recipe")
            .unwrap();
        let third = CATALOG
            .iter()
            .find(|def| def.key == "three_recipes")
            .unwrap();
        let now = Utc::now();
        assert_eq!(progress.units(first), (0, 1));
        assert!(progress.evaluate(now).is_empty());

        let metric = Metric::RecipesCreated;
        progress.counts.insert(metric.key().into(), 1);
        assert_eq!(progress.evaluate(now), [first.key]);
        progress.counts.insert(metric.key().into(), 2);
        assert!(progress.evaluate(now).is_empty());
        assert_eq!(progress.units(first), (1, 1));
        assert_eq!(progress.units(third), (2, 3));

        let later = now + chrono::Duration::days(1);
        progress.counts.insert(metric.key().into(), 3);
        assert_eq!(progress.evaluate(later), [third.key]);
        assert!(progress.evaluate(later).is_empty());

        progress.counts.clear();
        assert_eq!(progress.unlocked_at[first.key], now);
        assert_eq!(progress.unlocked_at[third.key], later);
        assert_eq!(progress.units(first), (1, 1));
        assert_eq!(progress.units(third), (3, 3));
    }
}
