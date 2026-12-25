use super::*;
use axum::{body::to_bytes, http::Request, routing::get, Router};
use noms::vocabulary::{
    index::{Catalog, Manifest, SearchIndex, MANIFEST_PATH},
    store, SeedFile, SourceManifest,
};
use tower::ServiceExt;

fn router(pool: sqlx::PgPool, actor: Option<uuid::Uuid>) -> Router {
    let router = Router::new()
        .route("/api/vocabulary/icons/{catalog}/{ids}", get(icons))
        .layer(Extension(pool.clone()))
        .route(MANIFEST_PATH, get(manifest))
        .route("/api/vocabulary/ingredients/{version}", get(catalog))
        .layer(Extension(IndexService::new(pool)));
    if let Some(user_id) = actor {
        router.layer(Extension(AuthUser { user_id }))
    } else {
        router
    }
}
fn request(path: &str) -> axum::http::request::Builder {
    Request::builder().uri(path)
}

#[tokio::test]
async fn anonymous_downloads_without_resolved_ip_fail_closed_before_accessing_database() {
    let pool = sqlx::postgres::PgPoolOptions::new()
        .connect_lazy("postgresql://unused:unused@127.0.0.1:1/unused")
        .unwrap();
    let app = router(pool, None);
    for url in [
        MANIFEST_PATH.to_string(),
        format!("/api/vocabulary/icons/ingredient/{}", uuid::Uuid::nil()),
        format!("/api/vocabulary/ingredients/{}.json", "0".repeat(64)),
    ] {
        let r = app
            .clone()
            .oneshot(
                request(&url)
                    .header(header::IF_NONE_MATCH, "*")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(r.status(), StatusCode::TOO_MANY_REQUESTS);
        assert_eq!(r.headers()[header::CACHE_CONTROL], "no-store");
    }
}

#[tokio::test]
async fn anonymous_downloads_with_resolved_ip_succeed() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let seed: SeedFile = serde_json::from_str(include_str!(
        "../../data/vocabulary/adapters/foodon-cooking-base-ingredients.json"
    ))
    .unwrap();
    let sources: SourceManifest = serde_json::from_str(include_str!(
        "../../data/vocabulary/adapters/foodon-cooking-base-sources.json"
    ))
    .unwrap();
    store::seed(&pool, &seed, &sources, false).await.unwrap();
    let app = router(pool, None);
    let ip_header = &*crate::middleware::rate_limit::RESOLVED_CLIENT_IP;
    let r = app
        .clone()
        .oneshot(
            request(MANIFEST_PATH)
                .header(ip_header, "198.51.100.10")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::OK);
    let manifest: Manifest =
        serde_json::from_slice(&to_bytes(r.into_body(), 1024 * 1024).await.unwrap()).unwrap();
    let r = app
        .clone()
        .oneshot(
            request(&manifest.url)
                .header(ip_header, "198.51.100.10")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::OK);
    let icon_url = format!("/api/vocabulary/icons/ingredient/{}", seed.entries[0].id);
    let r = app
        .oneshot(
            request(&icon_url)
                .header(ip_header, "198.51.100.10")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::OK);
}

#[tokio::test]
async fn downloads_are_compressed_versioned_conditional_and_refresh_after_seed_changes() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let mut seed: SeedFile = serde_json::from_str(include_str!(
        "../../data/vocabulary/adapters/foodon-cooking-base-ingredients.json"
    ))
    .unwrap();
    let sources: SourceManifest = serde_json::from_str(include_str!(
        "../../data/vocabulary/adapters/foodon-cooking-base-sources.json"
    ))
    .unwrap();
    store::seed(&pool, &seed, &sources, false).await.unwrap();
    let app = router(pool.clone(), Some(uuid::Uuid::new_v4()));
    let r = app
        .clone()
        .oneshot(request(MANIFEST_PATH).body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::OK);
    assert_eq!(r.headers()[header::CACHE_CONTROL], "private, no-cache");
    let etag = r.headers()[header::ETAG].clone();
    let initial: Manifest =
        serde_json::from_slice(&to_bytes(r.into_body(), 1024 * 1024).await.unwrap()).unwrap();
    initial.validate().unwrap();
    let r = app
        .clone()
        .oneshot(
            request(MANIFEST_PATH)
                .header(header::IF_NONE_MATCH, etag)
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::NOT_MODIFIED);
    assert!(to_bytes(r.into_body(), 1024).await.unwrap().is_empty());
    let r = app
        .clone()
        .oneshot(
            request(&initial.url)
                .header(header::ACCEPT_ENCODING, "br, gzip;q=1")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::OK);
    assert_eq!(r.headers()[header::CONTENT_ENCODING], "gzip");
    assert_eq!(
        r.headers()[header::CACHE_CONTROL],
        "private, max-age=31536000, immutable"
    );
    let tag = r.headers()[header::ETAG].clone();
    let bytes = to_bytes(r.into_body(), 4 * 1024 * 1024).await.unwrap();
    let mut decoded = Vec::new();
    std::io::Read::read_to_end(&mut flate2::read::GzDecoder::new(&bytes[..]), &mut decoded)
        .unwrap();
    let payload: Catalog = serde_json::from_slice(&decoded).unwrap();
    assert_eq!(payload.entries.len(), 100);
    let index = SearchIndex::new(&initial.version, payload, &initial.popularity).unwrap();
    assert_eq!(
        index.search("garbanzo")[0].id,
        store::autocomplete(&pool, "garbanzo").await.unwrap()[0].id
    );
    for word in ["description", "provenance", "source_mappings"] {
        assert!(!String::from_utf8_lossy(&decoded).contains(word));
    }
    let r = app
        .clone()
        .oneshot(
            request(&initial.url)
                .header(header::IF_NONE_MATCH, tag)
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(r.status(), StatusCode::NOT_MODIFIED);
    let r = app
        .clone()
        .oneshot(
            request(&initial.url)
                .header(header::ACCEPT_ENCODING, "gzip;q=0, identity")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert!(!r.headers().contains_key(header::CONTENT_ENCODING));
    assert_eq!(
        &to_bytes(r.into_body(), 4 * 1024 * 1024).await.unwrap()[..],
        &decoded
    );
    for (url, status) in [
        (
            "/api/vocabulary/ingredients/not-a-version.json".to_string(),
            StatusCode::BAD_REQUEST,
        ),
        (
            format!("/api/vocabulary/ingredients/{}.json", "0".repeat(64)),
            StatusCode::GONE,
        ),
    ] {
        let r = app
            .clone()
            .oneshot(request(&url).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(r.status(), status);
        assert_eq!(r.headers()[header::CACHE_CONTROL], "no-store");
    }
    seed.entries[0]
        .aliases
        .push("new browser cache identity".into());
    store::seed(&pool, &seed, &sources, false).await.unwrap();
    tokio::time::sleep(std::time::Duration::from_millis(1100)).await;
    let r = app
        .clone()
        .oneshot(request(MANIFEST_PATH).body(Body::empty()).unwrap())
        .await
        .unwrap();
    let changed: Manifest =
        serde_json::from_slice(&to_bytes(r.into_body(), 1024 * 1024).await.unwrap()).unwrap();
    assert_ne!(changed.version, initial.version);
    let r = app
        .oneshot(request(&changed.url).body(Body::empty()).unwrap())
        .await
        .unwrap();
    let body = to_bytes(r.into_body(), 4 * 1024 * 1024).await.unwrap();
    let index = SearchIndex::new(
        &changed.version,
        serde_json::from_slice(&body).unwrap(),
        &changed.popularity,
    )
    .unwrap();
    assert_eq!(
        index.search("new browser cache identity")[0].id,
        seed.entries[0].id
    );
}

#[tokio::test]
async fn icon_batches_are_bounded_and_respect_catalog_identity() {
    let (_db, pool) = crate::test_utils::setup_test_db().await;
    let app = router(pool.clone(), Some(uuid::Uuid::new_v4()));
    let id = uuid::Uuid::new_v4();
    let absent = uuid::Uuid::new_v4();
    let svg = include_str!("../../data/vocabulary/icons/tomato.svg");
    sqlx::query("INSERT INTO vocabulary_icons (id,svg,digest) VALUES ('tomato',$1,encode(sha256(convert_to($1,'UTF8')),'hex'))")
        .bind(svg).execute(&pool).await.unwrap();
    sqlx::query("INSERT INTO vocabulary_entries (id,dimension,locale,label,normalized_label,description,status,definition)
        VALUES ($1,'ingredient','en','tomato','tomato','','active','{}')").bind(id).execute(&pool).await.unwrap();
    sqlx::query("INSERT INTO vocabulary_ingredient_icons VALUES ($1,'tomato')")
        .bind(id)
        .execute(&pool)
        .await
        .unwrap();

    let fetch = |suffix: String| {
        app.clone().oneshot(
            request(&format!("/api/vocabulary/icons/{suffix}"))
                .body(Body::empty())
                .unwrap(),
        )
    };
    let too_many = (0..9)
        .map(|_| uuid::Uuid::new_v4().to_string())
        .collect::<Vec<_>>()
        .join(",");
    for invalid in [
        format!("ingredient/{too_many}"),
        format!("equipment/{id},{id}"),
        format!("units/{id}"),
        "ingredient/invalid".into(),
    ] {
        assert_eq!(
            fetch(invalid).await.unwrap().status(),
            StatusCode::BAD_REQUEST
        );
    }
    let rows = |suffix: String| {
        let result = fetch(suffix);
        async move {
            let r = result.await.unwrap();
            assert_eq!(r.status(), StatusCode::OK);
            assert_eq!(r.headers()[header::CACHE_CONTROL], "private, no-store");
            serde_json::from_slice::<Vec<noms::vocabulary::SuggestionIcon>>(
                &to_bytes(r.into_body(), 65536).await.unwrap(),
            )
            .unwrap()
        }
    };
    let found = rows(format!("ingredient/{absent},{id}")).await;
    assert_eq!(found.len(), 1);
    assert_eq!(found[0].entry_id, id);
    assert_eq!(found[0].svg, svg);
    assert!(rows(format!("equipment/{id}")).await.is_empty());
    sqlx::query("INSERT INTO vocabulary_equipment_icons VALUES ($1,'tomato')")
        .bind(id)
        .execute(&pool)
        .await
        .unwrap();
    assert_eq!(
        rows(format!("equipment/{id}")).await[0].digest,
        found[0].digest
    );
    sqlx::query("UPDATE vocabulary_entries SET status='retired' WHERE id=$1")
        .bind(id)
        .execute(&pool)
        .await
        .unwrap();
    assert!(rows(format!("ingredient/{id}")).await.is_empty());
}
