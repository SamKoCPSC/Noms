//! Ranked moderator lookups on indexed account names and public recipe titles.
use super::recipe_search::TITLE_PARTIAL;
use super::user_search::{DISPLAY_NAME_PARTIAL, USERNAME_PARTIAL};
use super::DbError;
use crate::api::admin_recipes::RecipeHit;
use crate::api::admin_users::Profile;
use sqlx::PgPool;

fn escape_like(ch: char) -> String {
    if matches!(ch, '%' | '_' | '\\') {
        format!("\\{ch}")
    } else {
        ch.to_string()
    }
}

// Anchored LIKE patterns describe exactly one insertion, deletion, substitution or adjacent swap.
// Escape the user's characters before introducing our single-character wildcard.
fn near_patterns(term: &[char]) -> Vec<String> {
    if term.len() < 5 {
        return Vec::new();
    }
    let chars: Vec<_> = term.iter().copied().map(escape_like).collect();
    let mut patterns = Vec::new();
    for i in 0..chars.len() {
        let before = chars[..i].concat();
        let after = chars[i + 1..].concat();
        patterns.push(format!("{before}{after}"));
        patterns.push(format!("{before}_{after}"));
        patterns.push(format!("{before}_{}{after}", chars[i]));
        if i + 1 < chars.len() {
            patterns.push(format!(
                "{before}{}{}{}",
                chars[i + 1],
                chars[i],
                chars[i + 2..].concat()
            ));
        }
    }
    patterns.push(format!("{}_", chars.concat()));
    patterns
}

fn match_tier(field: &str) -> String {
    let name = format!("lower({field} COLLATE pg_c_utf8)");
    format!(
        "CASE WHEN {name}=$1 THEN 0
        WHEN {name} LIKE ANY($2::text[]) THEN 1
        WHEN starts_with({name},$1) THEN 2
        WHEN char_length($1)>1 AND strpos({name},$1)>0 THEN 3 ELSE 4 END"
    )
}

async fn fetch_ranked<T>(
    pool: &PgPool,
    sql: &str,
    term: &str,
    page: u32,
    max_gram: usize,
) -> Result<Vec<T>, DbError>
where
    T: for<'r> sqlx::FromRow<'r, sqlx::postgres::PgRow> + Send + Unpin,
{
    let term = term.to_lowercase();
    let chars: Vec<_> = term.chars().collect();
    let offset = i64::from(page) * crate::api::moderation::PAGE_SIZE as i64;
    let mut query = sqlx::query_as(sql)
        .bind(&term)
        .bind(near_patterns(&chars))
        .bind(offset);
    if chars.len() >= 2 {
        // With a gap between the two indexed pieces, even a transposition can damage only one.
        // For short (non-fuzzy) searches the full literal is the index term.
        let n = if chars.len() >= 5 {
            ((chars.len() - 1) / 2).min(max_gram)
        } else {
            chars.len()
        };
        query = query
            .bind(chars[..n].iter().collect::<String>())
            .bind(chars[chars.len() - n..].iter().collect::<String>());
    }
    query.fetch_all(pool).await.map_err(DbError::Query)
}

pub(crate) async fn search_users(
    pool: &PgPool,
    term: &str,
    page: u32,
) -> Result<Vec<Profile>, DbError> {
    let avatar = super::managed_avatar_url_projection("u");
    // The n-gram index starts at two characters. Single-letter searches are exact/prefix only.
    let candidates = if term.to_lowercase().chars().count() == 1 {
        "SELECT id, 0::real AS score FROM users WHERE starts_with(lower(username COLLATE pg_c_utf8), $1)
            OR starts_with(lower(display_name COLLATE pg_c_utf8), $1)"
            .to_owned()
    } else {
        format!("SELECT u.id, pdb.score(u.id) AS score FROM users u WHERE
            {USERNAME_PARTIAL} @@@ pdb.term($4::text) OR {DISPLAY_NAME_PARTIAL} @@@ pdb.term($4::text)
         OR {USERNAME_PARTIAL} @@@ pdb.term($5::text) OR {DISPLAY_NAME_PARTIAL} @@@ pdb.term($5::text)")
    };
    let sql = format!(
        "WITH candidates AS MATERIALIZED ({candidates}), ranked AS MATERIALIZED (
        SELECT u.id, {username} AS handle_rank, {display} AS name_rank, c.score
        FROM candidates c JOIN users u ON u.id=c.id)
        SELECT u.id,u.username,u.display_name,{avatar} AS avatar_url,NULL::text AS bio
        FROM ranked r JOIN users u ON u.id=r.id WHERE least(handle_rank,name_rank)<4
        ORDER BY least(handle_rank,name_rank), (handle_rank<=name_rank) DESC, score DESC, u.id
        LIMIT 21 OFFSET $3",
        username = match_tier("u.username"),
        display = match_tier("u.display_name")
    );
    fetch_ranked(pool, &sql, term, page, 20).await
}

pub(crate) async fn search_recipes(
    pool: &PgPool,
    term: &str,
    page: u32,
) -> Result<Vec<RecipeHit>, DbError> {
    let candidates = if term.to_lowercase().chars().count() == 1 {
        "SELECT r.id, 0::real AS score FROM recipes r
         WHERE r.visibility='public' AND starts_with(lower(r.title COLLATE pg_c_utf8), $1)"
            .to_owned()
    } else {
        format!(
            "SELECT r.id, pdb.score(r.id) AS score FROM recipes r
            WHERE r.visibility='public' AND ({TITLE_PARTIAL} @@@ pdb.term($4::text)
            OR {TITLE_PARTIAL} @@@ pdb.term($5::text))"
        )
    };
    let tier = match_tier("r.title");
    let sql = format!("WITH candidates AS MATERIALIZED ({candidates}), ranked AS MATERIALIZED (
        SELECT r.id, r.user_id AS author_id, r.title, r.updated_at, {tier} AS tier, c.score
        FROM candidates c JOIN recipes r ON r.id=c.id),
        page AS (SELECT * FROM ranked WHERE tier<4 ORDER BY tier, score DESC, id LIMIT 21 OFFSET $3)
        SELECT p.id, p.title, p.author_id, p.updated_at, u.username, latest.version_number AS version,
          (SELECT min(rr.id) FROM recipe_report_versions v JOIN recipe_reports rr ON rr.evidence_id=v.id
           WHERE v.recipe_id=p.id AND v.version_number=latest.version_number AND rr.status='queued') AS open_case_id,
          (SELECT max(rr.id) FROM recipe_report_versions v JOIN recipe_reports rr ON rr.evidence_id=v.id
           WHERE v.recipe_id=p.id) AS report_id
        FROM page p JOIN users u ON u.id=p.author_id
        LEFT JOIN LATERAL (SELECT version_number FROM recipe_versions WHERE recipe_id=p.id
            ORDER BY version_number DESC LIMIT 1) latest ON true
        ORDER BY p.tier, p.score DESC, p.id");
    fetch_ranked(pool, &sql, term, page, 15).await
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    #[ignore = "requires SEARCH_TEST_DATABASE_URL backed by the pinned ParadeDB image"]
    async fn search_integration_admin_recipe_lookup_orders_public_titles_and_links_reports() {
        let pool = crate::test_utils::setup_search_test_db().await;
        let cook = crate::test_utils::insert_test_user(&pool).await;
        let other = crate::test_utils::insert_test_user(&pool).await;
        let title = format!("{} lemon tart", &cook.id.simple().to_string()[..8]);
        let titles = [
            (title.clone(), "public", cook.id),
            (title.replace("tart", "trat"), "public", cook.id),
            (format!("{title} with cream"), "public", cook.id),
            (format!("Classic {title}"), "public", cook.id),
            (title.clone(), "private", other.id),
            (format!("{title}!"), "unlisted", other.id),
        ];
        let mut ids = Vec::new();
        for (name, visibility, owner) in titles {
            let id: uuid::Uuid = sqlx::query_scalar(
                "INSERT INTO recipes(user_id,title,visibility) VALUES($1,$2,$3) RETURNING id",
            )
            .bind(owner)
            .bind(name)
            .bind(visibility)
            .fetch_one(&pool)
            .await
            .unwrap();
            ids.push(id);
        }
        sqlx::query(
            "INSERT INTO recipe_versions(recipe_id,version_number,snapshot) VALUES ($1,1,'{}')",
        )
        .bind(ids[0])
        .execute(&pool)
        .await
        .unwrap();
        let report:i64=sqlx::query_scalar(
            "WITH evidence AS (INSERT INTO recipe_report_versions(recipe_id,author_id,version_number,snapshot)
             VALUES ($1,$2,1,'{}') RETURNING id) INSERT INTO recipe_reports(evidence_id,reporter_id,reason)
             SELECT id,$3,'Fixture' FROM evidence RETURNING id")
            .bind(ids[0]).bind(cook.id).bind(other.id).fetch_one(&pool).await.unwrap();
        let hits = search_recipes(&pool, &title.to_uppercase(), 0)
            .await
            .unwrap();
        assert_eq!(hits.iter().map(|r| r.id).collect::<Vec<_>>(), ids[..4]);
        assert_eq!(hits[0].author_id, cook.id);
        assert_eq!(hits[0].username, cook.username);
        assert_eq!(hits[0].report_id, Some(report));
        assert_eq!(hits[0].version, Some(1));
        assert_eq!(hits[0].open_case_id, Some(report));
        assert!(hits[1..].iter().all(|r| r.report_id.is_none()));
        sqlx::query(
            "INSERT INTO recipes(user_id,title,visibility)
            SELECT $1,$2 || ' variation ' || i,'public' FROM generate_series(1,20) i",
        )
        .bind(cook.id)
        .bind(&title)
        .execute(&pool)
        .await
        .unwrap();
        let first = search_recipes(&pool, &title, 0).await.unwrap();
        let second = search_recipes(&pool, &title, 1).await.unwrap();
        assert_eq!(first.len(), 21);
        assert_eq!(second.len(), 4);
        assert_eq!(first[20].id, second[0].id);
        assert!(second
            .iter()
            .all(|hit| first[..20].iter().all(|prev| prev.id != hit.id)));
        sqlx::query("DELETE FROM recipe_reports WHERE id=$1")
            .bind(report)
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query("DELETE FROM recipe_report_versions WHERE recipe_id=$1")
            .bind(ids[0])
            .execute(&pool)
            .await
            .unwrap();
        sqlx::query("DELETE FROM users WHERE id=ANY($1)")
            .bind(vec![cook.id, other.id])
            .execute(&pool)
            .await
            .unwrap();
    }

    #[tokio::test]
    #[ignore = "requires SEARCH_TEST_DATABASE_URL backed by the pinned ParadeDB image"]
    async fn search_integration_admin_user_name_ranking() {
        let pool = crate::test_utils::setup_search_test_db().await;
        let token = uuid::Uuid::new_v4().simple().to_string()[..8].to_owned();
        let name = format!("{token}baker");
        let rows = [
            (name.clone(), "Exact".to_string()),
            (format!("display{token}"), name.clone()),
            (format!("{token}bakre"), "Near".into()),
            (format!("{name}club"), "Prefix".into()),
            (format!("chef{name}club"), "Substring".into()),
            (format!("outside{token}"), "Bio only".into()),
        ];
        let mut ids = Vec::new();
        for (handle, display) in &rows {
            let display = if display == &name {
                display.clone()
            } else {
                format!("{display}-{token}")
            };
            let id:uuid::Uuid = sqlx::query_scalar(
                "INSERT INTO users(username,display_name,email,bio) VALUES ($1,$2,$3,$4) RETURNING id")
                .bind(handle).bind(display).bind(format!("{handle}@example.test")).bind(&name)
                .fetch_one(&pool).await.unwrap();
            ids.push(id);
        }
        let results = search_users(&pool, &name.to_uppercase(), 0).await.unwrap();
        assert_eq!(results.iter().map(|u| u.id).collect::<Vec<_>>(), ids[..5]);
        // Insertion, deletion and substitution also match the whole account name.
        for typo in [
            format!("{token}bakr"),
            format!("{token}backer"),
            format!("{token}bakor"),
        ] {
            assert!(search_users(&pool, &typo, 0)
                .await
                .unwrap()
                .iter()
                .any(|u| u.id == ids[0]));
        }
        assert!(search_users(&pool, &name[1..], 0)
            .await
            .unwrap()
            .iter()
            .any(|u| u.id == ids[0]));
        let short = &token[..3];
        assert!(search_users(&pool, short, 0)
            .await
            .unwrap()
            .iter()
            .all(|u| u.username.to_lowercase().contains(short)
                || u.display_name.to_lowercase().contains(short)));
        // Include accented characters and literal LIKE wildcards in a display name.
        let accented = format!("CAFÉ_{token}%");
        sqlx::query("UPDATE users SET display_name=$1 WHERE id=$2")
            .bind(&accented)
            .bind(ids[0])
            .execute(&pool)
            .await
            .unwrap();
        let accented_hits = search_users(&pool, &accented.to_lowercase(), 0)
            .await
            .unwrap();
        assert_eq!(accented_hits.first().map(|u| u.id), Some(ids[0]));
        assert!(search_users(&pool, &name, 1).await.unwrap().is_empty());
        sqlx::query("DELETE FROM users WHERE id=ANY($1)")
            .bind(ids)
            .execute(&pool)
            .await
            .unwrap();
    }
}
