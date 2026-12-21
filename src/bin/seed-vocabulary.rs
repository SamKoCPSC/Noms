//! Deployment-role loader, also invoked explicitly for dry runs and repairs.
use noms::vocabulary::{self, SeedFile, SourceManifest};

#[tokio::main]
async fn main() {
    if let Err(error) = run().await {
        eprintln!("Vocabulary seed failed: {error}");
        std::process::exit(1);
    }
}

async fn run() -> Result<(), Box<dyn std::error::Error + Send + Sync>> {
    let mut file = None;
    let mut icons = None;
    let mut sources = "data/vocabulary/sources.json".to_string();
    let mut dry_run = false;
    let mut validate_only = false;
    let mut if_changed = false;
    let mut args = std::env::args().skip(1);
    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--dry-run" => dry_run = true,
            "--validate-only" => validate_only = true,
            "--if-changed" => if_changed = true,
            "--file" => file = Some(args.next().ok_or("--file requires a path")?),
            "--icons" => icons = Some(args.next().ok_or("--icons requires a directory")?),
            "--sources" => sources = args.next().ok_or("--sources requires a path")?,
            "--help" | "-h" => {
                println!("seed-vocabulary [--dry-run | --validate-only] [--if-changed] [--file PATH] [--sources PATH] [--icons DIRECTORY]\nThe default seed includes data/vocabulary/icons. A custom --file only updates artwork with an explicit --icons directory.\n--if-changed skips loading when the latest committed seed fingerprint matches. Omit it to check/repair database drift.\n--validate-only checks files without connecting to a database. Other modes require DATABASE_URL and an already-applied schema.");
                return Ok(());
            }
            _ => return Err(format!("Unknown argument: {arg}").into()),
        }
    }
    if file.is_none() && icons.is_none() {
        icons = Some("data/vocabulary/icons".to_owned());
    }
    let file = file
        .as_deref()
        .unwrap_or("data/vocabulary/ingredients.json");
    let seed: SeedFile = serde_json::from_slice(&std::fs::read(file)?)?;
    let sources: SourceManifest = serde_json::from_slice(&std::fs::read(sources)?)?;
    if dry_run && validate_only {
        return Err("--dry-run and --validate-only are mutually exclusive".into());
    }
    if if_changed && validate_only {
        return Err(
            "--if-changed requires a database and cannot be used with --validate-only".into(),
        );
    }
    let warnings = vocabulary::validate(&seed, &sources)?;
    let artwork = icons
        .as_deref()
        .map(|directory| vocabulary::icons::Artwork::load(directory.as_ref(), &seed))
        .transpose()?;
    if validate_only {
        println!(
            "{}",
            serde_json::json!({
                "valid": true,
                "icons": artwork.as_ref().map(|a|a.icon_count()),
                "entries": seed.entries.len(),
                "sources": sources.sources.len(),
                "warnings": warnings,
            })
        );
        return Ok(());
    }
    let url = std::env::var("DATABASE_URL").map_err(|_| "DATABASE_URL is required")?;
    let pool = sqlx::postgres::PgPoolOptions::new()
        .max_connections(1)
        .acquire_timeout(std::time::Duration::from_secs(10))
        .connect(&url)
        .await?;
    let report = vocabulary::store::seed_with_mode(
        &pool,
        &seed,
        &sources,
        dry_run,
        if_changed,
        artwork.as_ref(),
    )
    .await?;
    println!("{}", serde_json::to_string_pretty(&report)?);
    pool.close().await;
    Ok(())
}
