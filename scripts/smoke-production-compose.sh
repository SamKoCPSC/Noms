#!/usr/bin/env bash
# Run with locally built images: APP_IMAGE=... DB_IMAGE=... bash scripts/smoke-production-compose.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${APP_IMAGE:?set the updated app image}" "${DB_IMAGE:?set the extension-enabled db image}"
umask 077
tmp=$(mktemp -d)
project="noms-smoke-$(openssl rand -hex 5)"
dc=(docker compose -p "$project" -f compose.production.yaml -f "$tmp/test.yaml")
cleanup() { local status=$?; if (( status )); then "${dc[@]}" logs --tail 40 db app >&2 || true; fi; "${dc[@]}" down --volumes --remove-orphans >/dev/null || true; rm -rf "$tmp"; }
export APP_REPOSITORY=test/app POSTGRES_REPOSITORY=test/db CADDY_REPOSITORY=caddy
APP_DIGEST_HEX=$(printf '%064d' 0)
export APP_DIGEST_HEX POSTGRES_DIGEST_HEX="$APP_DIGEST_HEX" CADDY_DIGEST_HEX="$APP_DIGEST_HEX"
export PUBLIC_HOST=noms.example.org PROXY_IP=172.29.0.2 FRONTEND_SUBNET=172.29.0.0/24
export PG_DATA_DIR="$tmp" POSTGRES_DB=noms POSTGRES_BOOTSTRAP_USER=noms_owner
export POSTGRES_PASSWORD_PATH="$tmp/owner" APP_ENV_FILE="$tmp/app" MIGRATION_ENV_FILE="$tmp/migration"
owner=$(openssl rand -hex 24)
runtime=$(openssl rand -hex 24)
printf '%s' "$owner" > "$POSTGRES_PASSWORD_PATH"
# postgres drops privileges before reading a file-backed Compose secret.
chmod 0444 "$POSTGRES_PASSWORD_PATH"
url="postgres://noms_app:$runtime@db:5432/noms"
printf 'DATABASE_URL=%s\nMIGRATION_DATABASE_URL=postgres://noms_owner:%s@db:5432/noms\n' "$url" "$owner" > "$MIGRATION_ENV_FILE"
cat > "$APP_ENV_FILE" <<ENV
DATABASE_URL=$url
SESSION_SECRET=$(openssl rand -hex 32)
R2_ENDPOINT=https://objects.example.org
R2_PUBLIC_URL=https://media.example.org
R2_BUCKET=noms-smoke
R2_ACCESS_KEY_ID=smoke-access
R2_SECRET_ACCESS_KEY=$(openssl rand -hex 32)
GOOGLE_AUTH_URL=https://accounts.google.com/o/oauth2/v2/auth
GOOGLE_TOKEN_URL=https://oauth2.googleapis.com/token
GOOGLE_USERINFO_URL=https://openidconnect.googleapis.com/v1/userinfo
GITHUB_AUTH_URL=https://github.com/login/oauth/authorize
GITHUB_TOKEN_URL=https://github.com/login/oauth/access_token
GITHUB_USERINFO_URL=https://api.github.com/user
GITHUB_EMAILS_URL=https://api.github.com/user/emails
GOOGLE_CLIENT_ID=compose-test.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=$(openssl rand -hex 32)
GITHUB_CLIENT_ID=compose-smoke-client
GITHUB_CLIENT_SECRET=$(openssl rand -hex 32)
ENV
cat > "$tmp/test.yaml" <<'YAML'
services:
  db:
    image: ${DB_IMAGE}
    volumes:
      - type: volume
        source: smoke_db
        target: /var/lib/postgresql/data
  migrate:
    image: ${APP_IMAGE}
  app:
    image: ${APP_IMAGE}
volumes:
  smoke_db:
YAML
export APP_IMAGE DB_IMAGE
trap cleanup EXIT
"${dc[@]}" up -d --wait db
if timeout 30 "${dc[@]}" run --rm --no-deps app; then
    echo 'Unprepared database accepted' >&2; exit 1
else
    status=$?
    [ "$status" -ne 124 ] || { echo 'Unprepared app kept running' >&2; exit 1; }
fi
"${dc[@]}" run --rm migrate
"${dc[@]}" run --rm migrate
"${dc[@]}" up -d --wait --wait-timeout 120 app
sql() { "${dc[@]}" exec -T -e "PGPASSWORD=$runtime" db psql -X -w -h db -U noms_app -d noms -v ON_ERROR_STOP=1 -At "$@"; }
sql <<'SQL'
BEGIN;
INSERT INTO users (username, display_name, email) VALUES ('smoke', 'Smoke Test', 'smoke@example.org');
INSERT INTO recipes (user_id, title) SELECT id, 'Smoke soup' FROM users WHERE username='smoke';
COMMIT;
SQL
"${dc[@]}" down
"${dc[@]}" up -d --wait --wait-timeout 120 db app
test "$(sql -c "SELECT title FROM recipes WHERE id @@@ 'recipe_title_words:soup'")" = 'Smoke soup'
test "$(sql -c "SELECT EXISTS (SELECT FROM vocabulary_entries WHERE dimension='ingredient' AND status='active' AND normalized_label LIKE '%salt%')")" = t
echo 'Fresh preparation, seeded ingredient lookup and restart persistence passed.'
