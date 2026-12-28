use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum Queue {
    Waiting,
    Mine,
    Reviewing,
    Resolved,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Case {
    pub id: i64,
    pub title: String,
    pub excerpt: String,
    pub status: String,
    pub queued_at: chrono::DateTime<chrono::Utc>,
    pub reports: i64,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Evidence {
    pub author_id: Option<Uuid>,
    pub author: Option<String>,
    pub reported_body: String,
    pub recipe_version: i32,
    pub reason: String,
    pub reported_at: chrono::DateTime<chrono::Utc>,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct Entry {
    pub actor: String,
    pub action: String,
    pub rationale: String,
    pub created_at: chrono::DateTime<chrono::Utc>,
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct CaseInfo {
    pub photo_urls: Vec<String>,
    pub title: String,
    pub status: String,
    pub revision: i64,
    pub claimant: Option<Uuid>,
    pub reviewer: Option<String>,
    pub body: Option<String>,
    pub parent: Option<String>,
    pub parent_id: Option<i64>,
    pub hidden: bool,
}

#[derive(Clone, Serialize, Deserialize, PartialEq)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct CaseOpening {
    pub moderator: String,
    pub reason: String,
    pub opened_at: chrono::DateTime<chrono::Utc>,
    pub observed_body: String,
    pub recipe_version: i32,
    pub author_id: Option<Uuid>,
    pub author: Option<String>,
}

#[derive(Clone, Serialize, Deserialize, PartialEq)]
pub struct Detail {
    pub info: CaseInfo,
    pub opening: Option<CaseOpening>,
    pub evidence: Vec<Evidence>,
    pub history: Vec<Entry>,
}

#[derive(Clone, Copy, Serialize, Deserialize, PartialEq)]
pub enum Action {
    Claim,
    Release,
    Dismiss,
    Uphold,
    UpholdAndHide,
    Reverse,
}

const CLAIMED_BY_ANOTHER: &str = "Another moderator has claimed this case.";
const COMMENT_CHANGED: &str = "The comment changed. Review its current text before deciding.";
const CASE_CHANGED: &str = "The case changed. Review the latest details before retrying.";

pub(crate) fn review_error_message(error: &ServerFnError) -> &str {
    match error {
        ServerFnError::ServerError { message, .. }
            if matches!(
                message.as_str(),
                CLAIMED_BY_ANOTHER | COMMENT_CHANGED | CASE_CHANGED
            ) =>
        {
            message
        }
        _ => "Action could not be saved. Check the latest case details before retrying.",
    }
}

#[cfg(feature = "server")]
fn permitted(user: Uuid, configured: &str) -> bool {
    configured
        .split(',')
        .any(|entry| entry.trim().parse::<Uuid>() == Ok(user))
}

#[cfg(feature = "server")]
pub(crate) fn is_moderator(user: Uuid) -> bool {
    permitted(
        user,
        &std::env::var("NOMS_COMMENT_MODERATOR_IDS").unwrap_or_default(),
    )
}

#[cfg(feature = "server")]
pub(super) async fn moderator(expected: Option<Uuid>) -> Result<Uuid, ServerFnError> {
    let user = crate::auth::account_binding::require_form_account(expected).await?;
    if !is_moderator(user) {
        return Err(ServerFnError::new("Moderator access required"));
    }
    Ok(user)
}

#[cfg(feature = "server")]
fn db_error(_: sqlx::Error) -> ServerFnError {
    ServerFnError::new("Moderation service unavailable")
}

pub const PAGE_SIZE: usize = 20;

#[server]
pub async fn list_cases(
    expected: Option<Uuid>,
    queue: Queue,
    page: u32,
) -> Result<Vec<Case>, ServerFnError> {
    let actor = moderator(expected).await?;
    let filter = match queue {
        Queue::Waiting => "c.status IN ('queued','flagged','unflagged','uncertain')",
        Queue::Reviewing => "c.status='reviewing'",
        Queue::Mine => "c.status='reviewing' AND c.claimant=$1",
        Queue::Resolved => "c.resolved_at IS NOT NULL",
    };
    let order = if queue == Queue::Resolved {
        "c.resolved_at DESC, c.id DESC"
    } else {
        "c.queued_at, c.id"
    };
    // Only fixed SQL fragments are selected above. The actor and pagination offset are bound.
    let sql = format!("SELECT c.id, r.title, c.status::text AS status, c.queued_at,
        (SELECT count(*) FROM comment_reports WHERE case_id=c.id) AS reports,
        COALESCE(left(o.observed_body,160),(SELECT left(reported_body,160) FROM comment_reports WHERE case_id=c.id ORDER BY id LIMIT 1),'') AS excerpt
        FROM comment_review_cases c JOIN recipes r ON r.id=c.recipe_id
        LEFT JOIN comment_case_openings o ON o.case_id=c.id
        WHERE $1::uuid IS NOT NULL AND c.queued_at IS NOT NULL AND {filter}
        ORDER BY {order} LIMIT 21 OFFSET $2");
    sqlx::query_as(&sql)
        .bind(actor)
        .bind(i64::from(page) * 20)
        .fetch_all(&crate::db::get_pool())
        .await
        .map_err(db_error)
}

#[server]
pub async fn case_detail(
    expected: Option<Uuid>,
    id: i64,
    evidence_page: u32,
) -> Result<Detail, ServerFnError> {
    moderator(expected).await?;
    load_case_detail(&crate::db::get_pool(), id, evidence_page).await
}

#[cfg(feature = "server")]
async fn load_case_detail(
    pool: &sqlx::PgPool,
    id: i64,
    evidence_page: u32,
) -> Result<Detail, ServerFnError> {
    let mut tx = pool.begin().await.map_err(db_error)?;
    sqlx::query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ, READ ONLY")
        .execute(&mut *tx)
        .await
        .map_err(db_error)?;
    let info = sqlx::query_as("SELECT r.title,c.status::text AS status,
        ARRAY(SELECT a.full_url FROM comment_case_media_refs f JOIN media_assets a ON a.id=f.asset_id
              WHERE f.case_id=c.id ORDER BY f.position) AS photo_urls,c.revision,c.claimant,u.username AS reviewer,
        m.body,COALESCE(m.parent_id,c.reported_parent_id) AS parent_id,p.body AS parent,COALESCE(m.moderation_hidden,false) AS hidden
        FROM comment_review_cases c JOIN recipes r ON r.id=c.recipe_id LEFT JOIN users u ON u.id=c.claimant
        LEFT JOIN recipe_comments m ON m.id=c.comment_id LEFT JOIN recipe_comments p ON p.id=COALESCE(m.parent_id,c.reported_parent_id)
        WHERE c.id=$1 AND c.queued_at IS NOT NULL").bind(id).fetch_optional(&mut *tx).await.map_err(db_error)?
        .ok_or_else(||ServerFnError::new("Case unavailable"))?;
    let opening = sqlx::query_as(
        "SELECT COALESCE(m.username,'Former moderator') AS moderator, o.reason, o.opened_at,
                o.observed_body, o.recipe_version, o.author_id, u.username AS author
         FROM comment_case_openings o LEFT JOIN users m ON m.id=o.moderator_id
         LEFT JOIN users u ON u.id=o.author_id WHERE o.case_id=$1",
    )
    .bind(id)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?;
    let evidence = sqlx::query_as(
        "SELECT r.reported_author_id AS author_id,u.username AS author,r.reported_body,r.recipe_version,r.reason,r.reported_at FROM comment_reports r LEFT JOIN users u ON u.id=r.reported_author_id
        WHERE case_id=$1 ORDER BY reported_body,recipe_version,r.id LIMIT 21 OFFSET $2",
    )
    .bind(id)
    .bind(i64::from(evidence_page) * 20)
    .fetch_all(&mut *tx)
    .await
    .map_err(db_error)?;
    let history = sqlx::query_as(
        "SELECT COALESCE(u.username,'Former moderator') AS actor,e.action,e.rationale,e.created_at
        FROM comment_review_events e LEFT JOIN users u ON u.id=e.actor_id
        WHERE e.case_id=$1 ORDER BY e.id DESC",
    )
    .bind(id)
    .fetch_all(&mut *tx)
    .await
    .map_err(db_error)?;
    tx.commit().await.map_err(db_error)?;
    Ok(Detail {
        info,
        opening,
        evidence,
        history,
    })
}

// Callers hold the recipe lock, shared with comment edits, reports and review decisions.
#[cfg(feature = "server")]
pub(super) async fn active_comment_case(
    tx: &mut sqlx::Transaction<'_, sqlx::Postgres>,
    recipe: Uuid,
    comment: i64,
) -> Result<i64, sqlx::Error> {
    let id = sqlx::query_scalar(
        "INSERT INTO comment_review_cases (recipe_id,comment_id,reported_parent_id)
         SELECT recipe_id,id,parent_id FROM recipe_comments WHERE recipe_id=$1 AND id=$2
         ON CONFLICT (comment_id) WHERE resolved_at IS NULL
         DO UPDATE SET comment_id=EXCLUDED.comment_id RETURNING id",
    )
    .bind(recipe)
    .bind(comment)
    .fetch_one(&mut **tx)
    .await?;
    // Photos are immutable across text edits. Retain one copy per case for both
    // member reports and moderator-initiated reviews, even after deletion.
    sqlx::query(
        "INSERT INTO comment_case_media_refs(case_id,position,asset_id)
                 SELECT $1,position,asset_id FROM comment_media_refs WHERE comment_id=$2
                 ON CONFLICT DO NOTHING",
    )
    .bind(id)
    .bind(comment)
    .execute(&mut **tx)
    .await?;
    Ok(id)
}

#[server]
pub async fn open_comment_case(
    expected: Option<Uuid>,
    comment: i64,
    observed: String,
    previous_case: Option<i64>,
    reason: String,
) -> Result<i64, ServerFnError> {
    let actor = moderator(expected).await?;
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later"))?;
    queue_comment(
        &crate::db::get_pool(),
        actor,
        comment,
        &observed,
        previous_case,
        &reason,
    )
    .await
}

#[cfg(feature = "server")]
async fn queue_comment(
    pool: &sqlx::PgPool,
    actor: Uuid,
    comment: i64,
    observed: &str,
    previous_case: Option<i64>,
    reason: &str,
) -> Result<i64, ServerFnError> {
    let reason = reason.trim();
    if reason.is_empty() || reason.chars().count() > 2000 {
        return Err(ServerFnError::new(
            "Enter a reason of up to 2000 characters",
        ));
    }
    let unavailable =
        || ServerFnError::new("Comment changed or unavailable. Refresh before opening a case.");
    let mut tx = pool.begin().await.map_err(db_error)?;
    let recipe: Uuid = sqlx::query_scalar(
        "SELECT r.id FROM recipes r JOIN recipe_comments m ON m.recipe_id=r.id
         WHERE m.id=$1 AND r.visibility='public' FOR UPDATE OF r",
    )
    .bind(comment)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?
    .ok_or_else(unavailable)?;
    let (version, author): (i32, Option<Uuid>) = sqlx::query_as(
        "SELECT version_number, author_id FROM recipe_comments WHERE id=$1 AND recipe_id=$2 AND body=$3",
    )
    .bind(comment)
    .bind(recipe)
    .bind(observed)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?
    .ok_or_else(unavailable)?;

    // A retry from an older screen must still land on the case it originally opened,
    // even if a reviewer has since resolved it.
    let latest: Option<(i64, bool)> = sqlx::query_as(
        "SELECT id, resolved_at IS NULL FROM comment_review_cases
         WHERE comment_id=$1 AND queued_at IS NOT NULL ORDER BY id DESC LIMIT 1",
    )
    .bind(comment)
    .fetch_optional(&mut *tx)
    .await
    .map_err(db_error)?;
    if let Some((id, active)) = latest {
        if active || Some(id) != previous_case {
            tx.commit().await.map_err(db_error)?;
            return Ok(id);
        }
    }

    let id = active_comment_case(&mut tx, recipe, comment)
        .await
        .map_err(db_error)?;
    sqlx::query(
        "INSERT INTO comment_case_openings(case_id,moderator_id,reason,observed_body,recipe_version,author_id)
         VALUES($1,$2,$3,$4,$5,$6)",
    )
    .bind(id)
    .bind(actor)
    .bind(reason)
    .bind(observed)
    .bind(version)
    .bind(author)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;
    sqlx::query("UPDATE comment_review_cases SET status='queued',queued_at=now(),revision=revision+1 WHERE id=$1")
        .bind(id).execute(&mut *tx).await.map_err(db_error)?;
    tx.commit().await.map_err(db_error)?;
    Ok(id)
}

#[server]
pub async fn review(
    expected: Option<Uuid>,
    id: i64,
    revision: i64,
    action: Action,
    rationale: String,
    observed: Option<String>,
) -> Result<(), ServerFnError> {
    let actor = moderator(expected).await?;
    crate::security::enforce_user_request_budget(actor, crate::security::RequestClass::Mutation)
        .map_err(|_| ServerFnError::new("Please try again later"))?;
    transition(
        &crate::db::get_pool(),
        actor,
        id,
        revision,
        action,
        &rationale,
        observed.as_deref(),
    )
    .await
}

#[cfg(feature = "server")]
async fn transition(
    pool: &sqlx::PgPool,
    actor: Uuid,
    id: i64,
    revision: i64,
    action: Action,
    rationale: &str,
    observed: Option<&str>,
) -> Result<(), ServerFnError> {
    let rationale = rationale.trim();
    if (action != Action::Claim && rationale.is_empty()) || rationale.chars().count() > 2000 {
        return Err(ServerFnError::new(
            "Enter a reason of up to 2000 characters",
        ));
    }
    let mut tx = pool.begin().await.map_err(db_error)?;
    // Take the same recipe lock as public comment mutations before locking the case.
    sqlx::query(
        "SELECT r.id FROM recipes r JOIN comment_review_cases c ON c.recipe_id=r.id
        WHERE c.id=$1 AND c.queued_at IS NOT NULL FOR UPDATE OF r",
    )
    .bind(id)
    .fetch_one(&mut *tx)
    .await
    .map_err(db_error)?;
    let (status,claimant,current,comment,body): (String,Option<Uuid>,i64,i64,Option<String>) =
        sqlx::query_as("SELECT c.status::text,c.claimant,c.revision,c.comment_id,m.body FROM comment_review_cases c
        LEFT JOIN recipe_comments m ON m.id=c.comment_id WHERE c.id=$1 FOR UPDATE OF c")
        .bind(id).fetch_one(&mut *tx).await.map_err(db_error)?;
    let mine = status == "reviewing" && claimant == Some(actor);
    if action != Action::Release && status == "reviewing" && claimant.is_some() && !mine {
        return Err(ServerFnError::new(CLAIMED_BY_ANOTHER));
    }
    let resolved = matches!(
        action,
        Action::Uphold | Action::UpholdAndHide | Action::Dismiss
    );
    if ((mine && resolved) || action == Action::Reverse) && body.as_deref() != observed {
        return Err(ServerFnError::new(COMMENT_CHANGED));
    }
    if revision != current {
        return Err(ServerFnError::new(CASE_CHANGED));
    }
    let (next, event) = match action {
        Action::Reverse if status == "upheld" => {
            // Only the most recent hide on this comment can control its visibility.
            let updated = sqlx::query(
                "UPDATE recipe_comments SET moderation_hidden=false
            WHERE id=$1 AND moderation_hidden AND body IS NOT NULL AND $2=(
                SELECT e.case_id FROM comment_review_events e
                JOIN comment_review_cases c ON c.id=e.case_id
                WHERE c.comment_id=$1 AND e.action='upheld and hid comment'
                ORDER BY e.id DESC LIMIT 1)",
            )
            .bind(comment)
            .bind(id)
            .execute(&mut *tx)
            .await
            .map_err(db_error)?;
            let event = if updated.rows_affected() == 1 {
                "reversed decision and restored comment"
            } else {
                "reversed decision"
            };
            ("dismissed", event)
        }
        Action::Reverse => return Err(ServerFnError::new(CASE_CHANGED)),
        Action::Claim
            if matches!(
                status.as_str(),
                "queued" | "flagged" | "unflagged" | "uncertain"
            ) =>
        {
            ("reviewing", "claimed")
        }
        Action::Release if status == "reviewing" => ("queued", "released"),
        Action::Dismiss if mine => ("dismissed", "dismissed"),
        Action::Uphold if mine => ("upheld", "upheld"),
        Action::UpholdAndHide if mine && body.is_some() => ("upheld", "upheld and hid comment"),
        _ => return Err(ServerFnError::new("Action unavailable for this case")),
    };
    if action == Action::UpholdAndHide {
        sqlx::query("UPDATE recipe_comments SET moderation_hidden=true WHERE id=$1")
            .bind(comment)
            .execute(&mut *tx)
            .await
            .map_err(db_error)?;
    }
    sqlx::query("UPDATE comment_review_cases SET status=$2::text::comment_review_status,claimant=$3,revision=revision+1,
        resolved_at=CASE WHEN $4 THEN now() ELSE resolved_at END WHERE id=$1")
        .bind(id).bind(next).bind((action==Action::Claim).then_some(actor)).bind(resolved).execute(&mut *tx).await.map_err(db_error)?;
    sqlx::query(
        "INSERT INTO comment_review_events(case_id,actor_id,action,rationale) VALUES ($1,$2,$3,$4)",
    )
    .bind(id)
    .bind(actor)
    .bind(event)
    .bind(rationale)
    .execute(&mut *tx)
    .await
    .map_err(db_error)?;

    if action == Action::UpholdAndHide || event == "reversed decision and restored comment" {
        let comment_info: Option<(Option<Uuid>, Uuid)> =
            sqlx::query_as("SELECT author_id, recipe_id FROM recipe_comments WHERE id = $1")
                .bind(comment)
                .fetch_optional(&mut *tx)
                .await
                .map_err(db_error)?;
        if let Some((Some(author_id), recipe_id)) = comment_info {
            let notif = if action == Action::UpholdAndHide {
                let dedupe = format!("comment_hidden:{id}:{author_id}");
                crate::db::notifications::create_notification_in_tx(
                    &mut tx,
                    crate::db::notifications::NewNotification::new(
                        author_id,
                        crate::notifications::NotificationKind::ModerationNotice,
                        "One of your comments was hidden by a moderator",
                    )
                    .body("A moderator reviewed your comment and hid it from public view.")
                    .target_url("/terms")
                    .dedupe(&dedupe),
                )
                .await
            } else {
                let url = format!("/recipes/{recipe_id}#comment-{comment}");
                let dedupe = format!("comment_restored:{id}:{author_id}");
                crate::db::notifications::create_notification_in_tx(
                    &mut tx,
                    crate::db::notifications::NewNotification::new(
                        author_id,
                        crate::notifications::NotificationKind::ModerationNotice,
                        "Your comment was restored",
                    )
                    .body("A moderator reviewed your comment and restored it to public view.")
                    .target_url(&url)
                    .recipe(recipe_id)
                    .comment(comment)
                    .dedupe(&dedupe),
                )
                .await
            };
            notif.map_err(db_error)?;
        }
    }

    if resolved {
        let reporters: Vec<Uuid> = sqlx::query_scalar(
            "SELECT DISTINCT reporter_id FROM comment_reports WHERE case_id = $1 AND reporter_id IS NOT NULL",
        )
        .bind(id)
        .fetch_all(&mut *tx)
        .await
        .map_err(db_error)?;
        for reporter_id in reporters {
            crate::db::notifications::notify_report_resolved(
                &mut tx,
                reporter_id,
                &format!("comment_report_resolved:{id}:{reporter_id}"),
                "the comment you reported",
            )
            .await
            .map_err(db_error)?;
        }
    }

    tx.commit().await.map_err(db_error)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;

    #[test]
    fn permission_requires_an_explicit_account_uuid() {
        let moderator = Uuid::new_v4();
        let member = Uuid::new_v4();
        assert!(permitted(moderator, &format!("unknown, {moderator}")));
        assert!(!permitted(member, &moderator.to_string()));
        assert!(!permitted(member, ""));
    }

    #[tokio::test]
    async fn moderation_direct_open_preserves_evidence_and_reuses_active_cases() {
        use crate::test_utils::{insert_test_recipe, insert_test_user, setup_test_db};
        let (_db, pool) = setup_test_db().await;
        let cook = insert_test_user(&pool).await;
        let alice = insert_test_user(&pool).await;
        let bob = insert_test_user(&pool).await;
        let recipe = insert_test_recipe(&pool, cook.id, "public").await;
        sqlx::query("INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,'{}') ON CONFLICT DO NOTHING")
            .bind(recipe.id).execute(&pool).await.unwrap();
        let comment: i64 = sqlx::query_scalar(
            "INSERT INTO recipe_comments(request_id,recipe_id,version_number,author_id,body)
             VALUES(gen_random_uuid(),$1,1,$2,'Original') RETURNING id",
        )
        .bind(recipe.id)
        .bind(cook.id)
        .fetch_one(&pool)
        .await
        .unwrap();
        let open = |actor, prior| {
            queue_comment(&pool, actor, comment, "Original", prior, " Needs review ")
        };
        for (body, reason) in [("Stale text", "Review"), ("Original", "   ")] {
            assert!(queue_comment(&pool, alice.id, comment, body, None, reason)
                .await
                .is_err());
        }
        for visibility in ["private", "unlisted"] {
            sqlx::query("UPDATE recipes SET visibility=$2 WHERE id=$1")
                .bind(recipe.id)
                .bind(visibility)
                .execute(&pool)
                .await
                .unwrap();
            assert!(open(alice.id, None).await.is_err());
        }
        sqlx::query("UPDATE recipes SET visibility='public' WHERE id=$1")
            .bind(recipe.id)
            .execute(&pool)
            .await
            .unwrap();

        let (a, b) = tokio::try_join!(open(alice.id, None), open(bob.id, None)).unwrap();
        assert_eq!(a, b);
        let detail = load_case_detail(&pool, a, 0).await.unwrap();
        let opening = detail.opening.unwrap();
        assert_eq!(detail.info.status, "queued");
        assert!(detail.info.claimant.is_none() && detail.evidence.is_empty());
        assert!(opening.moderator == alice.username || opening.moderator == bob.username);
        assert_eq!(opening.author_id, Some(cook.id));
        assert_eq!(opening.reason, "Needs review");
        assert_eq!(opening.recipe_version, 1);
        assert_eq!(opening.observed_body, "Original");
        let revision = detail.info.revision;
        transition(&pool, alice.id, a, revision, Action::Claim, "", None)
            .await
            .unwrap();
        assert_eq!(open(bob.id, None).await.unwrap(), a);
        transition(
            &pool,
            alice.id,
            a,
            revision + 1,
            Action::Dismiss,
            "Reviewed",
            Some("Original"),
        )
        .await
        .unwrap();
        assert_eq!(open(bob.id, None).await.unwrap(), a);

        // Promote a below-threshold case without creating a second case or a member report.
        let collecting: i64 = sqlx::query_scalar(
            "INSERT INTO comment_review_cases(recipe_id,comment_id) VALUES($1,$2) RETURNING id",
        )
        .bind(recipe.id)
        .bind(comment)
        .fetch_one(&pool)
        .await
        .unwrap();
        sqlx::query("INSERT INTO comment_reports(case_id,reporter_id,reason,reported_body,recipe_version) VALUES($1,$2,'Flag','Original',1)")
            .bind(collecting).bind(bob.id).execute(&pool).await.unwrap();
        assert_eq!(open(alice.id, Some(a)).await.unwrap(), collecting);
        sqlx::query("DELETE FROM recipe_comments WHERE id=$1")
            .bind(comment)
            .execute(&pool)
            .await
            .unwrap();
        assert!(open(alice.id, Some(collecting)).await.is_err());
        let detail = load_case_detail(&pool, collecting, 0).await.unwrap();
        assert!(detail.info.body.is_none());
        assert_eq!(detail.evidence.len(), 1);
        assert_eq!(detail.opening.unwrap().observed_body, "Original");
    }

    #[tokio::test]
    async fn moderation_claim_decision_and_public_visibility() {
        let (_database, pool) = crate::test_utils::setup_test_db().await;
        let users: Vec<Uuid> = sqlx::query_scalar("INSERT INTO users(username,display_name,email)
            SELECT 'mod'||n,'Moderator '||n,n||'@example.test' FROM generate_series(1,2) n RETURNING id")
            .fetch_all(&pool).await.unwrap();
        let recipe: Uuid=sqlx::query_scalar("INSERT INTO recipes(user_id,title,visibility) VALUES($1,'Baking','public') RETURNING id")
            .bind(users[0]).fetch_one(&pool).await.unwrap();
        sqlx::query(
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,'{}')",
        )
        .bind(recipe)
        .execute(&pool)
        .await
        .unwrap();
        let comment = |parent: Option<i64>| {
            sqlx::query_scalar::<_,i64>("INSERT INTO recipe_comments(recipe_id,version_number,request_id,body,parent_id) VALUES($1,1,gen_random_uuid(),'Example',$2) RETURNING id").bind(recipe).bind(parent).fetch_one(&pool)
        };
        let root = comment(None).await.unwrap();
        let child = comment(Some(root)).await.unwrap();
        let case:i64=sqlx::query_scalar("INSERT INTO comment_review_cases(recipe_id,comment_id,status,queued_at) VALUES($1,$2,'queued',now()) RETURNING id").bind(recipe).bind(root).fetch_one(&pool).await.unwrap();
        let (a, b) = tokio::join!(
            transition(&pool, users[0], case, 0, Action::Claim, "", None),
            transition(&pool, users[1], case, 0, Action::Claim, "", None)
        );
        assert_ne!(a.is_ok(), b.is_ok());
        let (owner, other) = if a.is_ok() {
            (users[0], users[1])
        } else {
            (users[1], users[0])
        };
        assert_eq!(
            review_error_message(&a.err().or(b.err()).unwrap()),
            CLAIMED_BY_ANOTHER
        );
        assert!(transition(
            &pool,
            other,
            case,
            1,
            Action::Dismiss,
            "Reviewed",
            Some("Example")
        )
        .await
        .is_err());
        let changed = transition(
            &pool,
            owner,
            case,
            1,
            Action::UpholdAndHide,
            "Advertising",
            Some("Older text"),
        )
        .await
        .unwrap_err();
        assert_eq!(review_error_message(&changed), COMMENT_CHANGED);
        transition(
            &pool,
            other,
            case,
            1,
            Action::Release,
            "Reviewer unavailable",
            None,
        )
        .await
        .unwrap();
        transition(&pool, other, case, 2, Action::Claim, "", None)
            .await
            .unwrap();
        transition(
            &pool,
            other,
            case,
            3,
            Action::UpholdAndHide,
            "Advertising",
            Some("Example"),
        )
        .await
        .unwrap();
        assert!(transition(
            &pool,
            other,
            case,
            3,
            Action::Dismiss,
            "Retry",
            Some("Example")
        )
        .await
        .is_err());
        let result:(String,bool,i64)=sqlx::query_as("SELECT status::text,resolved_at IS NOT NULL,(SELECT count(*) FROM comment_review_events WHERE case_id=$1) FROM comment_review_cases WHERE id=$1")
            .bind(case).fetch_one(&pool).await.unwrap();
        assert_eq!(result, ("upheld".into(), true, 4));
        let rows = crate::api::comments::read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap();
        assert!(rows[0].moderation_hidden && rows[0].body.is_none() && rows[0].has_replies);
        assert_eq!(
            crate::api::comments::read_thread(&pool, recipe, Some(root), 0, None)
                .await
                .unwrap()[0]
                .id,
            child
        );

        let closed_at: chrono::DateTime<chrono::Utc> =
            sqlx::query_scalar("SELECT resolved_at FROM comment_review_cases WHERE id=$1")
                .bind(case)
                .fetch_one(&pool)
                .await
                .unwrap();
        let reverse = |actor, revision, reason: &'static str| {
            transition(
                &pool,
                actor,
                case,
                revision,
                Action::Reverse,
                reason,
                Some("Example"),
            )
        };
        assert!(reverse(owner, 4, " ").await.is_err());
        assert!(reverse(owner, 3, "Old case details").await.is_err());
        let reason = "The link answers the cooking question.";
        let (first, second) = tokio::join!(reverse(owner, 4, reason), reverse(other, 4, reason));
        assert_ne!(first.is_ok(), second.is_ok());
        let actor = if first.is_ok() { owner } else { other };
        assert!(reverse(actor, 5, "Duplicate request").await.is_err());

        let rows = crate::api::comments::read_thread(&pool, recipe, None, 0, None)
            .await
            .unwrap();
        assert!(!rows[0].moderation_hidden && rows[0].has_replies);
        assert_eq!(rows[0].body.as_deref(), Some("Example"));
        let audit:(Uuid,String,String,chrono::DateTime<chrono::Utc>,i64) = sqlx::query_as(
            "SELECT e.actor_id,e.rationale,c.status::text,c.resolved_at,c.revision FROM comment_review_events e
             JOIN comment_review_cases c ON c.id=e.case_id WHERE c.id=$1 AND e.action='reversed decision and restored comment'")
            .bind(case).fetch_one(&pool).await.unwrap();
        assert_eq!(
            audit,
            (actor, reason.into(), "dismissed".into(), closed_at, 5)
        );

        // An upheld report can also be reversed when the reviewer chose to leave the comment visible.
        let no_hide: i64 = sqlx::query_scalar("INSERT INTO comment_review_cases(recipe_id,comment_id,status,queued_at) VALUES($1,$2,'queued',now()) RETURNING id")
            .bind(recipe).bind(root).fetch_one(&pool).await.unwrap();
        transition(&pool, owner, no_hide, 0, Action::Claim, "", None)
            .await
            .unwrap();
        transition(
            &pool,
            owner,
            no_hide,
            1,
            Action::Uphold,
            "Off topic",
            Some("Example"),
        )
        .await
        .unwrap();

        // A fresh report cycle can hide the comment again. The earlier case has no further authority over visibility.
        let later:i64=sqlx::query_scalar("INSERT INTO comment_review_cases(recipe_id,comment_id,status,queued_at) VALUES($1,$2,'queued',now()) RETURNING id")
            .bind(recipe).bind(root).fetch_one(&pool).await.unwrap();
        transition(&pool, owner, later, 0, Action::Claim, "", None)
            .await
            .unwrap();
        transition(
            &pool,
            owner,
            later,
            1,
            Action::UpholdAndHide,
            "New complaint",
            Some("Example"),
        )
        .await
        .unwrap();
        assert!(reverse(actor, 5, "Earlier decision").await.is_err());
        transition(
            &pool,
            other,
            no_hide,
            2,
            Action::Reverse,
            reason,
            Some("Example"),
        )
        .await
        .unwrap();
        let outcome: (String, String, bool) = sqlx::query_as(
            "SELECT c.status::text,r.action,m.moderation_hidden
            FROM comment_review_cases c JOIN comment_review_events r ON r.case_id=c.id
            JOIN recipe_comments m ON m.id=c.comment_id WHERE c.id=$1 ORDER BY r.id DESC LIMIT 1",
        )
        .bind(no_hide)
        .fetch_one(&pool)
        .await
        .unwrap();
        assert_eq!(
            outcome,
            ("dismissed".into(), "reversed decision".into(), true)
        );
        sqlx::query("UPDATE recipe_comments SET body=NULL WHERE id=$1")
            .bind(root)
            .execute(&pool)
            .await
            .unwrap();
        transition(&pool, owner, later, 2, Action::Reverse, reason, None)
            .await
            .unwrap();
        let action: String = sqlx::query_scalar(
            "SELECT action FROM comment_review_events WHERE case_id=$1 ORDER BY id DESC LIMIT 1",
        )
        .bind(later)
        .fetch_one(&pool)
        .await
        .unwrap();
        assert_eq!(action, "reversed decision");
    }
}
