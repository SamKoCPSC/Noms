pub mod achievements;
pub mod admin_comments;
pub mod admin_recipes;
pub mod admin_users;
pub mod artwork;
pub mod collection;
pub mod collection_portability;
pub mod commenting_restrictions;
pub mod comments;
pub mod grocery_list;
pub mod meal_plan;
pub mod moderation;
pub mod moderation_history;
pub mod notifications;
pub mod pantry;
pub mod recipe;
pub mod recipe_reports;
pub mod user_reports;

pub mod search;

pub mod upload;

#[cfg(feature = "server")]
mod unit_validation;
pub mod vocabulary;
#[cfg(feature = "server")]
pub mod vocabulary_index;

#[cfg(feature = "server")]
pub mod recipe_archive;

#[cfg(feature = "server")]
mod recipe_json_media;

#[cfg(feature = "server")]
pub(crate) mod recipe_html;

#[cfg(feature = "server")]
pub(crate) mod collection_html;
