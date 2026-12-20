use super::admin_users::CommentItem;
use dioxus::prelude::*;
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Clone, PartialEq, Serialize, Deserialize)]
#[cfg_attr(feature = "server", derive(sqlx::FromRow))]
pub struct CommentHit {
    #[cfg_attr(feature = "server", sqlx(flatten))]
    pub comment: CommentItem,
    pub author_id: Option<Uuid>,
    pub username: Option<String>,
}

#[server]
pub async fn find_comments(
    expected: Option<Uuid>,
    text: String,
    page: u32,
) -> Result<Vec<CommentHit>, ServerFnError> {
    let actor = super::moderation::moderator(expected).await?;
    crate::security::enforce_request_budget(Some(actor), crate::security::RequestClass::Search)
        .map_err(|_| ServerFnError::new("Too many search requests"))?;
    let term = text.trim();
    if term.is_empty() || term.chars().count() > crate::search::MAX_SEARCH_TEXT_CHARS {
        return Err(ServerFnError::new(
            "Enter up to 256 characters of comment text",
        ));
    }
    super::search::database_budget(search(&crate::db::get_pool(), term, page)).await
}

#[cfg(feature = "server")]
async fn search(
    pool: &sqlx::PgPool,
    term: &str,
    page: u32,
) -> Result<Vec<CommentHit>, crate::db::DbError> {
    let limit = super::moderation::PAGE_SIZE as i64;
    sqlx::query_as(
        "WITH words AS MATERIALIZED (
            SELECT unnest(pdb.tokenize_simple($1::text::pdb.simple)) AS word
         ), hits AS MATERIALIZED (
            SELECT m.id, mismatch.typos, strpos(lower(m.body COLLATE pg_c_utf8),lower($1 COLLATE pg_c_utf8))>0 AS phrase,
                   pdb.score(m.id) AS score
            FROM recipe_comments m JOIN recipes r ON r.id=m.recipe_id
            CROSS JOIN LATERAL (
                SELECT count(*) AS typos FROM words
                WHERE NOT EXISTS (
                    SELECT 1 FROM unnest(pdb.tokenize_simple(m.body::pdb.simple)) AS body_word
                    WHERE body_word = words.word
                )
            ) mismatch
            WHERE r.visibility='public' AND m.body IS NOT NULL AND mismatch.typos <= 1
              AND m.id @@@ (
                  SELECT coalesce(paradedb.boolean(must => array_agg(
                      CASE WHEN char_length(word) >= 5 THEN
                          paradedb.fuzzy_term('comment_body_words', word, 1, true, false)
                      ELSE paradedb.term('comment_body_words', word) END
                  ), should => ARRAY[paradedb.match_conjunction('comment_body_words', $1::text)]),
                  paradedb.empty()) FROM words
              )
            ORDER BY typos, phrase DESC, score DESC, m.id DESC LIMIT $2 OFFSET $3
         )
         SELECT m.id,r.title,m.recipe_id,m.version_number,m.body,
               ARRAY(SELECT a.full_url FROM comment_media_refs f JOIN media_assets a ON a.id=f.asset_id
                   WHERE f.comment_id=m.id ORDER BY f.position) AS photo_urls, m.parent_id,m.moderation_hidden,m.created_at,
                m.author_id,u.username,c.case_id,c.case_active,c.reported
         FROM hits h JOIN recipe_comments m ON m.id=h.id JOIN recipes r ON r.id=m.recipe_id
         LEFT JOIN users u ON u.id=m.author_id
         CROSS JOIN LATERAL (
            SELECT max(c.id) FILTER (WHERE c.queued_at IS NOT NULL) AS case_id,
                   count(*) FILTER (WHERE c.queued_at IS NOT NULL AND c.resolved_at IS NULL)>0 AS case_active,
                   count(*)>0 AS reported
            FROM comment_review_cases c WHERE c.comment_id=m.id
         ) c
         ORDER BY h.typos,h.phrase DESC,h.score DESC,h.id DESC",
    )
    .bind(term)
    .bind(limit + 1)
    .bind(i64::from(page) * limit)
    .fetch_all(pool)
    .await
    .map_err(crate::db::DbError::Query)
}

#[cfg(all(test, feature = "server"))]
mod tests {
    use super::*;

    #[tokio::test]
    #[ignore = "requires SEARCH_TEST_DATABASE_URL backed by the pinned ParadeDB image"]
    async fn search_integration_admin_comments_ranks_threads_and_enforces_visibility() {
        use crate::test_utils::{insert_test_recipe, insert_test_user, setup_search_test_db};
        let pool = setup_search_test_db().await;
        let cook = insert_test_user(&pool).await;
        let public = insert_test_recipe(&pool, cook.id, "public").await.id;
        let private = insert_test_recipe(&pool, cook.id, "private").await.id;
        let unlisted = insert_test_recipe(&pool, cook.id, "unlisted").await.id;
        let word = format!("zest{}", Uuid::new_v4().simple());
        let phrase = format!("orange {word}");
        let separated = format!("{word} from an orange");
        for recipe in [public, private, unlisted] {
            sqlx::query(
                "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES($1,1,'{}')",
            )
            .bind(recipe)
            .execute(&pool)
            .await
            .unwrap();
        }
        let insert = |recipe: Uuid, body: String, parent: Option<i64>, hidden: bool| {
            sqlx::query_scalar::<_, i64>(
                "INSERT INTO recipe_comments(request_id,recipe_id,version_number,author_id,body,parent_id,moderation_hidden)
                 VALUES(gen_random_uuid(),$1,1,$2,$3,$4,$5) RETURNING id",
            )
            .bind(recipe)
            .bind(cook.id)
            .bind(body)
            .bind(parent)
            .bind(hidden)
            .fetch_one(&pool)
        };
        let root = insert(public, separated, None, false).await.unwrap();
        let reply = insert(public, phrase.clone(), Some(root), true)
            .await
            .unwrap();
        insert(private, phrase.clone(), None, false).await.unwrap();
        insert(unlisted, phrase.clone(), None, false).await.unwrap();
        let deleted = insert(public, phrase.clone(), None, false).await.unwrap();
        sqlx::query("UPDATE recipe_comments SET body=NULL,author_id=NULL WHERE id=$1")
            .bind(deleted)
            .execute(&pool)
            .await
            .unwrap();
        let case: i64 = sqlx::query_scalar(
            "INSERT INTO comment_review_cases(recipe_id,comment_id,status,queued_at)
                  VALUES($1,$2,'queued',now()) RETURNING id",
        )
        .bind(public)
        .bind(reply)
        .fetch_one(&pool)
        .await
        .unwrap();
        insert(public, word.clone(), None, false).await.unwrap();
        let hits = search(&pool, &phrase.to_uppercase(), 0).await.unwrap();
        assert_eq!(
            hits.iter().map(|h| h.comment.id).collect::<Vec<_>>(),
            [reply, root]
        );
        assert_eq!(hits[0].comment.parent_id, Some(root));
        assert!(hits[0].comment.moderation_hidden);
        assert_eq!(hits[0].comment.case_id, Some(case));
        assert_eq!(hits[0].author_id, Some(cook.id));

        let near = insert(public, format!("oranges {word}"), None, false)
            .await
            .unwrap();
        let ranked = search(&pool, &phrase, 0).await.unwrap();
        assert_eq!(
            ranked.iter().map(|h| h.comment.id).collect::<Vec<_>>(),
            [reply, root, near]
        );

        // Insertion, deletion, substitution and an adjacent transposition.
        for query_word in ["orrange", "ornge", "orxnge", "ornage"] {
            let hits = search(&pool, &format!("{word}, {query_word}"), 0)
                .await
                .unwrap();
            assert!(hits.iter().any(|h| h.comment.id == reply), "{query_word}");
        }
        for query in [
            format!("ornage {word}x"), // one typo in each word
            format!("orxxge {word}"),  // two edits in the same word
            format!("lime {word}"),    // missing word
            "!!!".to_string(),
        ] {
            assert!(
                search(&pool, &query, 0).await.unwrap().is_empty(),
                "{query}"
            );
        }
        let short = insert(public, format!("salt {word}"), None, false)
            .await
            .unwrap();
        let hits = search(&pool, &format!("selt {word}"), 0).await.unwrap();
        assert!(!hits.iter().any(|h| h.comment.id == short));

        sqlx::query("UPDATE recipe_comments SET author_id=NULL WHERE id=$1")
            .bind(root)
            .execute(&pool)
            .await
            .unwrap();
        for _ in 0..20 {
            insert(public, phrase.clone(), None, false).await.unwrap();
        }
        let first = search(&pool, &phrase, 0).await.unwrap();
        let second = search(&pool, &phrase, 1).await.unwrap();
        assert_eq!(first.len(), 21);
        assert_eq!(second.len(), 3);
        assert_eq!(first[20].comment.id, second[0].comment.id);
        assert_eq!(second[1].comment.id, root);
        assert!(second[1].username.is_none());
        assert_eq!(second[2].comment.id, near);
        sqlx::query("DELETE FROM users WHERE id=$1")
            .bind(cook.id)
            .execute(&pool)
            .await
            .unwrap();
    }
}
