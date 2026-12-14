use chrono::{DateTime, Datelike, NaiveDate, Utc};
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

pub const ACTIONS: &[(&str, &str)] = &[
    ("user_upheld", "Upheld user report"),
    ("user_dismissed", "Dismissed user report"),
    ("comment_opened", "Opened comment case"),
    ("comment_claimed", "Claimed comment case"),
    ("comment_released", "Released comment case"),
    ("comment_dismissed", "Dismissed comment case"),
    ("comment_upheld", "Upheld comment case"),
    (
        "comment_upheld_and_hid_comment",
        "Upheld case and hid comment",
    ),
    ("comment_reversed_decision", "Reversed comment decision"),
    (
        "comment_reversed_decision_and_restored_comment",
        "Reversed decision and restored comment",
    ),
    ("recipe_opened", "Opened recipe case"),
    ("recipe_dismissed", "Dismissed recipe case"),
    ("recipe_upheld", "Upheld recipe case"),
    ("recipe_hidden", "Upheld case and hid recipe"),
    ("recipe_restored", "Restored recipe"),
    ("commenting_applied", "Restricted commenting"),
    ("commenting_lifted", "Lifted commenting restriction"),
    ("publishing_applied", "Restricted recipe publishing"),
    ("publishing_lifted", "Lifted publishing restriction"),
    ("account_applied", "Suspended account"),
    ("account_lifted", "Lifted account suspension"),
];

pub fn label(action: &str) -> Option<&'static str> {
    ACTIONS
        .iter()
        .find(|(code, _)| *code == action)
        .map(|(_, label)| *label)
}

#[derive(Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Filters {
    pub moderator: String,
    pub member: String,
    pub action: String,
    pub from: String,
    pub through: String,
}

fn day(value: &str) -> Result<Option<NaiveDate>, &'static str> {
    if value.is_empty() {
        return Ok(None);
    }
    NaiveDate::parse_from_str(value, "%Y-%m-%d")
        .ok()
        .filter(|d| (1..=9999).contains(&d.year()))
        .map(Some)
        .ok_or("Enter a valid date.")
}

impl Filters {
    pub fn validate(&self) -> Result<(), &'static str> {
        for name in [&self.moderator, &self.member] {
            if name.len() > 100
                || (!name.is_empty() && name.trim().trim_start_matches('@').is_empty())
            {
                return Err("Enter a username or account ID.");
            }
        }
        if !self.action.is_empty() && label(&self.action).is_none() {
            return Err("Select a valid moderation action.");
        }
        if let (Some(from), Some(through)) = (day(&self.from)?, day(&self.through)?) {
            if from > through {
                return Err("The end date must be on or after the start date.");
            }
        }
        Ok(())
    }
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
pub struct Cursor {
    at: DateTime<Utc>,
    action: String,
    event_id: i64,
}

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Event {
    pub at: DateTime<Utc>,
    pub action: String,
    pub event_id: i64,
    pub actor_id: Option<Uuid>,
    pub actor: Option<String>,
    pub subject_id: Option<Uuid>,
    pub subject: Option<String>,
    pub reason: String,
    pub ends_at: Option<DateTime<Utc>>,
    pub comment_case: Option<i64>,
    pub recipe_report: Option<i64>,
    pub user_report: Option<i64>,
    pub title: Option<String>,
}

impl Event {
    pub fn cursor(&self) -> Cursor {
        Cursor {
            at: self.at,
            action: self.action.clone(),
            event_id: self.event_id,
        }
    }
}

#[server]
pub async fn moderation_history(
    expected: Option<Uuid>,
    filters: Filters,
    before: Option<Cursor>,
) -> Result<Vec<Event>, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    filters.validate().map_err(ServerFnError::new)?;
    if before
        .as_ref()
        .is_some_and(|c| c.event_id <= 0 || label(&c.action).is_none())
    {
        return Err(ServerFnError::new("Invalid history cursor."));
    }
    crate::security::enforce_request_budget(Some(actor), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many history requests."))?;
    super::search::database_budget(read(
        &crate::db::get_pool(),
        actor,
        &filters,
        before.as_ref(),
    ))
    .await
}

#[cfg(feature = "server")]
async fn read(
    pool: &sqlx::PgPool,
    viewer: Uuid,
    filters: &Filters,
    before: Option<&Cursor>,
) -> Result<Vec<Event>, crate::db::DbError> {
    use crate::db::DbError;
    // An unknown handle must match nothing, never turn into an unfiltered query.
    let mut ids = [None, None];
    for (slot, input) in ids.iter_mut().zip([&filters.moderator, &filters.member]) {
        if input.is_empty() {
            continue;
        }
        let input = input.trim();
        if let Ok(id) = Uuid::parse_str(input) {
            *slot = Some(id);
        } else {
            // Match profile lookup exactly. Handles can differ only by case.
            // Concatenation avoids the two pg_search aliases on username.
            *slot = sqlx::query_scalar("SELECT id FROM users WHERE (username || '') = $1")
                .bind(input.trim_start_matches('@'))
                .fetch_optional(pool)
                .await
                .map_err(DbError::Query)?;
            if slot.is_none() {
                return Ok(Vec::new());
            }
        }
    }
    let midnight = |d: NaiveDate| d.and_time(chrono::NaiveTime::MIN).and_utc();
    let from = day(&filters.from).ok().flatten().map(midnight);
    let until = day(&filters.through)
        .ok()
        .flatten()
        .and_then(|d| d.succ_opt())
        .map(midnight);
    sqlx::query_as(include_str!("moderation_history.sql"))
        .bind(ids[0])
        .bind(ids[1])
        .bind(&filters.action)
        .bind(from)
        .bind(until)
        .bind(before.map(|c| c.at))
        .bind(before.map(|c| &c.action))
        .bind(before.map(|c| c.event_id))
        .bind((super::moderation::PAGE_SIZE + 1) as i64)
        .bind(viewer)
        .fetch_all(pool)
        .await
        .map_err(DbError::Query)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;
    use crate::test_utils::{insert_test_recipe, insert_test_user, setup_test_db};

    #[test]
    fn invalid_dates_and_unknown_actions_are_rejected() {
        for (from, through, action) in [
            ("2026-04-31", "", ""),
            ("2026-01-02", "2026-01-01", ""),
            ("", "", "not_an_action"),
        ] {
            assert!(Filters {
                from: from.into(),
                through: through.into(),
                action: action.into(),
                ..Default::default()
            }
            .validate()
            .is_err());
        }
    }

    #[tokio::test]
    async fn user_history_only_shows_decisions_and_attributes_them_to_the_subject() {
        let (_db, pool) = setup_test_db().await;
        let subject = insert_test_user(&pool).await;
        let reporter = insert_test_user(&pool).await;
        let reviewer = insert_test_user(&pool).await;
        let id: i64 = sqlx::query_scalar(
            "INSERT INTO user_reports(subject_id,reporter_id,username,display_name,category,reason)
             VALUES ($1,$2,$3,$4,'other','Private report') RETURNING id",
        )
        .bind(subject.id)
        .bind(reporter.id)
        .bind(&subject.username)
        .bind(&subject.display_name)
        .fetch_one(&pool)
        .await
        .unwrap();
        assert!(read(&pool, reviewer.id, &Filters::default(), None)
            .await
            .unwrap()
            .is_empty());
        sqlx::query("UPDATE user_reports SET reviewer_id=$1, status='dismissed', rationale='Reviewed', resolved_at=now() WHERE id=$2")
            .bind(reviewer.id).bind(id).execute(&pool).await.unwrap();
        let mut filters = Filters {
            member: subject.id.to_string(),
            action: "user_dismissed".into(),
            ..Default::default()
        };
        let independent = insert_test_user(&pool).await;
        for view in [
            Filters::default(),
            filters.clone(),
            Filters {
                moderator: reviewer.username.clone(),
                member: subject.username.clone(),
                ..Default::default()
            },
        ] {
            assert!(read(&pool, subject.id, &view, None)
                .await
                .unwrap()
                .is_empty());
            let rows = read(&pool, independent.id, &view, None).await.unwrap();
            assert_eq!(rows.len(), 1);
            assert_eq!(rows[0].actor_id, Some(reviewer.id));
            assert_eq!(rows[0].user_report, Some(id));
            assert_eq!(rows[0].reason, "Reviewed");
        }
        filters.member = reporter.id.to_string();
        assert!(read(&pool, reviewer.id, &filters, None)
            .await
            .unwrap()
            .is_empty());
    }

    #[tokio::test]
    async fn history_tracks_original_and_reversing_moderators_without_duplicating_reports() {
        let (_db, pool) = setup_test_db().await;
        let member = insert_test_user(&pool).await;
        let reviewer = insert_test_user(&pool).await;
        let second = insert_test_user(&pool).await;
        sqlx::query("UPDATE users SET username='Baker' WHERE id=$1")
            .bind(member.id)
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query("UPDATE users SET username='baker' WHERE id=$1")
            .bind(second.id)
            .execute(&pool)
            .await
            .unwrap();
        let recipe = insert_test_recipe(&pool, reviewer.id, "public").await;
        let case: i64 = sqlx::query_scalar(
            "INSERT INTO comment_review_cases(recipe_id,comment_id,status,queued_at)
            VALUES ($1,77,'dismissed',now()) RETURNING id",
        )
        .bind(recipe.id)
        .fetch_one(&pool)
        .await
        .unwrap();
        // The leaf comment is gone and its author differs from the recipe owner.
        for reporter in [reviewer.id, second.id] {
            sqlx::query("INSERT INTO comment_reports(case_id,reporter_id,reported_author_id,reason,reported_body,recipe_version)
                VALUES ($1,$2,$3,'member report','text',1)")
                .bind(case).bind(reporter).bind(member.id).execute(&pool).await.unwrap();
        }
        sqlx::query("INSERT INTO comment_review_events(case_id,actor_id,action,rationale,created_at) VALUES
            ($1,$2,'upheld and hid comment','first decision','2026-06-01 00:00Z'),
            ($1,$3,'reversed decision and restored comment','appeal','2026-06-01 23:59:59.999999Z')")
            .bind(case).bind(reviewer.id).bind(second.id).execute(&pool).await.unwrap();
        let filters = Filters {
            member: "@Baker".into(),
            from: "2026-06-01".into(),
            through: "2026-06-01".into(),
            ..Default::default()
        };
        // The unfiltered path resolves evidence after LIMIT.
        let unfiltered = read(&pool, reviewer.id, &Filters::default(), None)
            .await
            .unwrap();
        assert_eq!(unfiltered.len(), 2);
        assert!(unfiltered
            .iter()
            .all(|row| row.subject_id == Some(member.id)));

        // Fill the first unfiltered page with newer actions on another member.
        // Filtering after pagination would hide both of the original events.
        sqlx::query(
            "INSERT INTO commenting_restrictions(user_id, applied_at, applied_by, reason, lifted_at, lift_reason)
             SELECT $1, '2026-06-03 10:00Z', $2, 'applied', '2026-06-03 11:00Z', 'lifted'
             FROM generate_series(1, $3::int)",
        )
        .bind(reviewer.id)
        .bind(second.id)
        .bind(super::super::moderation::PAGE_SIZE as i32)
        .execute(&pool)
        .await
        .unwrap();
        let by_member = Filters {
            member: member.id.to_string(),
            ..Default::default()
        };
        let filtered = read(&pool, reviewer.id, &by_member, None).await.unwrap();
        assert!(filtered == unfiltered);

        let other = Filters {
            member: "@baker".into(),
            ..filters.clone()
        };
        assert!(read(&pool, reviewer.id, &other, None)
            .await
            .unwrap()
            .is_empty());
        let events = read(&pool, reviewer.id, &filters, None).await.unwrap();
        assert_eq!(events.len(), 2);
        assert_eq!(events[0].reason, "appeal");
        assert_eq!(events[0].actor_id, Some(second.id));
        assert_eq!(events[1].actor_id, Some(reviewer.id));
        assert!(events.iter().all(|e| e.comment_case == Some(case)
            && e.subject_id == Some(member.id)
            && label(&e.action).is_some()));
        let mut filters = Filters {
            moderator: reviewer.username.clone(),
            action: "comment_upheld_and_hid_comment".into(),
            ..filters
        };
        assert_eq!(
            read(&pool, reviewer.id, &filters, None)
                .await
                .unwrap()
                .len(),
            1
        );
        filters.moderator = "baker".into();
        assert!(read(&pool, reviewer.id, &filters, None)
            .await
            .unwrap()
            .is_empty());
        filters.moderator = "missing_user".into();
        assert!(read(&pool, reviewer.id, &filters, None)
            .await
            .unwrap()
            .is_empty());
        filters = Filters {
            from: "2026-06-02".into(),
            ..by_member
        };
        assert!(read(&pool, reviewer.id, &filters, None)
            .await
            .unwrap()
            .is_empty());
    }

    #[tokio::test]
    async fn history_keeps_recipe_evidence_and_distinguishes_restoration_from_resolution() {
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;
        let evidence: i64 = sqlx::query_scalar(
            r#"INSERT INTO recipe_report_versions(author_id,version_number,snapshot)
            VALUES ($1, 3, '{"title":"Cinnamon bread"}') RETURNING id"#,
        )
        .bind(user.id)
        .fetch_one(&pool)
        .await
        .unwrap();
        let id: i64 = sqlx::query_scalar("INSERT INTO recipe_reports(evidence_id,moderator_opened,opened_by,reason,reported_at,
            status,reviewer_id,rationale,resolved_at,hid_recipe,restored_at,restoration_reason)
            VALUES($1,true,$2,'open',now()-interval '2 days','upheld',$2,'hide',now()-interval '1 day',true,now(),'restore') RETURNING id")
            .bind(evidence).bind(actor.id).fetch_one(&pool).await.unwrap();
        sqlx::query("INSERT INTO recipe_reports(evidence_id,reporter_id,reason) VALUES ($1,$2,'unreviewed report')")
            .bind(evidence).bind(user.id).execute(&pool).await.unwrap();
        let rows = read(
            &pool,
            actor.id,
            &Filters {
                member: user.id.to_string(),
                ..Default::default()
            },
            None,
        )
        .await
        .unwrap();
        assert_eq!(
            rows.iter().map(|e| e.action.as_str()).collect::<Vec<_>>(),
            ["recipe_restored", "recipe_hidden", "recipe_opened"]
        );
        assert_eq!(rows[0].actor, None);
        assert_eq!(rows[0].reason, "restore");
        assert!(rows
            .iter()
            .all(|e| e.recipe_report == Some(id) && e.title.as_deref() == Some("Cinnamon bread")));
    }

    #[tokio::test]
    async fn history_cursor_handles_equal_timestamps_across_all_restriction_tables() {
        let (_db, pool) = setup_test_db().await;
        let user = insert_test_user(&pool).await;
        let actor = insert_test_user(&pool).await;
        for table in [
            "commenting_restrictions",
            "recipe_publishing_restrictions",
            "account_restrictions",
        ] {
            sqlx::query(&format!("INSERT INTO {table}(user_id, applied_at,applied_by,reason,lifted_at,lift_reason)
                SELECT $1,'2026-01-01 10:00Z',$2,'applied','2026-01-02 10:00Z','lifted' FROM generate_series(1,9)"))
                .bind(user.id).bind(actor.id).execute(&pool).await.unwrap();
        }
        let mut cursor = None;
        let mut seen = std::collections::HashSet::new();
        loop {
            let rows = read(&pool, actor.id, &Filters::default(), cursor.as_ref())
                .await
                .unwrap();
            assert!(rows.len() <= super::super::moderation::PAGE_SIZE + 1);
            for row in rows.iter().take(super::super::moderation::PAGE_SIZE) {
                assert!(label(&row.action).is_some());
                assert!(seen.insert((row.action.clone(), row.event_id)));
                assert_eq!(row.actor_id.is_none(), row.reason == "lifted");
                cursor = Some(row.cursor());
            }
            if rows.len() <= super::super::moderation::PAGE_SIZE {
                break;
            }
        }
        assert_eq!(seen.len(), 54);
    }
}
