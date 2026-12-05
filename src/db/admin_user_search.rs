//! Moderator name lookup. The public directory also searches biographies and uses a different order.
use super::user_search::{DISPLAY_NAME_PARTIAL, USERNAME_PARTIAL};
use super::DbError;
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

pub(crate) async fn search(pool: &PgPool, term: &str, page: u32) -> Result<Vec<Profile>, DbError> {
    let term = term.to_lowercase();
    let chars: Vec<_> = term.chars().collect();
    let offset = i64::from(page) * crate::api::moderation::PAGE_SIZE as i64;
    let avatar = super::managed_avatar_url_projection("u");
    // The n-gram index starts at two characters. Single-letter searches are exact/prefix only.
    let candidates = if chars.len() == 1 {
        "SELECT id, 0::real AS score FROM users WHERE starts_with(lower(username COLLATE pg_c_utf8), $1)
            OR starts_with(lower(display_name COLLATE pg_c_utf8), $1)"
            .to_owned()
    } else {
        format!("SELECT u.id, pdb.score(u.id) AS score FROM users u WHERE
            {USERNAME_PARTIAL} @@@ pdb.term($4::text) OR {DISPLAY_NAME_PARTIAL} @@@ pdb.term($4::text)
         OR {USERNAME_PARTIAL} @@@ pdb.term($5::text) OR {DISPLAY_NAME_PARTIAL} @@@ pdb.term($5::text)")
    };
    let tier = |field: &str| {
        let name = format!("lower({field} COLLATE pg_c_utf8)");
        format!(
            "CASE WHEN {name}=$1 THEN 0
        WHEN {name} LIKE ANY($2::text[]) THEN 1
        WHEN starts_with({name},$1) THEN 2
        WHEN char_length($1)>1 AND strpos({name},$1)>0 THEN 3 ELSE 4 END"
        )
    };
    let sql = format!(
        "WITH candidates AS MATERIALIZED ({candidates}), ranked AS MATERIALIZED (
        SELECT u.id, {username} AS handle_rank, {display} AS name_rank, c.score
        FROM candidates c JOIN users u ON u.id=c.id)
        SELECT u.id,u.username,u.display_name,{avatar} AS avatar_url,NULL::text AS bio
        FROM ranked r JOIN users u ON u.id=r.id WHERE least(handle_rank,name_rank)<4
        ORDER BY least(handle_rank,name_rank), (handle_rank<=name_rank) DESC, score DESC, u.id
        LIMIT 21 OFFSET $3",
        username = tier("u.username"),
        display = tier("u.display_name")
    );
    let mut query = sqlx::query_as(&sql)
        .bind(&term)
        .bind(near_patterns(&chars))
        .bind(offset);
    if chars.len() >= 2 {
        // With a gap between the two indexed pieces, even a transposition can damage only one.
        // For short (non-fuzzy) searches the full literal is the index term.
        let n = if chars.len() >= 5 {
            ((chars.len() - 1) / 2).min(20)
        } else {
            chars.len()
        };
        query = query
            .bind(chars[..n].iter().collect::<String>())
            .bind(chars[chars.len() - n..].iter().collect::<String>());
    }
    query.fetch_all(pool).await.map_err(DbError::Query)
}

#[cfg(test)]
mod tests {
    use super::*;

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
        let results = search(&pool, &name.to_uppercase(), 0).await.unwrap();
        assert_eq!(results.iter().map(|u| u.id).collect::<Vec<_>>(), ids[..5]);
        // Insertion, deletion and substitution also match the whole account name.
        for typo in [
            format!("{token}bakr"),
            format!("{token}backer"),
            format!("{token}bakor"),
        ] {
            assert!(search(&pool, &typo, 0)
                .await
                .unwrap()
                .iter()
                .any(|u| u.id == ids[0]));
        }
        assert!(search(&pool, &name[1..], 0)
            .await
            .unwrap()
            .iter()
            .any(|u| u.id == ids[0]));
        let short = &token[..3];
        assert!(search(&pool, short, 0).await.unwrap().iter().all(|u| u
            .username
            .to_lowercase()
            .contains(short)
            || u.display_name.to_lowercase().contains(short)));
        // Include accented characters and literal LIKE wildcards in a display name.
        let accented = format!("CAFÉ_{token}%");
        sqlx::query("UPDATE users SET display_name=$1 WHERE id=$2")
            .bind(&accented)
            .bind(ids[0])
            .execute(&pool)
            .await
            .unwrap();
        let accented_hits = search(&pool, &accented.to_lowercase(), 0).await.unwrap();
        assert_eq!(accented_hits.first().map(|u| u.id), Some(ids[0]));
        assert!(search(&pool, &name, 1).await.unwrap().is_empty());
        sqlx::query("DELETE FROM users WHERE id=ANY($1)")
            .bind(ids)
            .execute(&pool)
            .await
            .unwrap();
    }
}
