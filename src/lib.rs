//! Shared achievement, vocabulary and unit contracts, plus seed tooling.
pub mod achievements;
pub mod equipment;
pub mod units;
pub mod vocabulary;

#[cfg(all(feature = "server", test))]
mod test_database;
