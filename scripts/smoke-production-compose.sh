#!/usr/bin/env bash
# Run with locally built images: APP_IMAGE=... DB_IMAGE=... bash scripts/smoke-production-compose.sh
set -euo pipefail
cd "$(dirname "$0")/.."
: "${APP_IMAGE:?set the updated app image}" "${DB_IMAGE:?set the extension-enabled db image}"
umask 077
tmp=$(mktemp -d)
project="noms-smoke-$(openssl rand -hex 5)"
dc=(docker compose -p "$project" -f compose.production.yaml -f "$tmp/test.yaml")
cleanup() { local status=$?; if (( status )); then "${dc[@]}" logs --tail 40 db app garage >&2 || true; fi; "${dc[@]}" down --volumes --remove-orphans >/dev/null || true; rm -rf "$tmp"; }
export APP_REPOSITORY=test/app POSTGRES_REPOSITORY=test/db CADDY_REPOSITORY=caddy
APP_DIGEST_HEX=$(printf '%064d' 0)
export APP_DIGEST_HEX POSTGRES_DIGEST_HEX="$APP_DIGEST_HEX" CADDY_DIGEST_HEX="$APP_DIGEST_HEX"
export PUBLIC_HOST=noms.example.org APP_IP=172.29.0.3 PROXY_IP=172.29.0.254 FRONTEND_SUBNET=172.29.0.0/24
export PG_DATA_DIR="$tmp" POSTGRES_DB=noms POSTGRES_BOOTSTRAP_USER=noms_owner
export POSTGRES_PASSWORD_PATH="$tmp/owner" APP_ENV_FILE="$tmp/app" MIGRATION_ENV_FILE="$tmp/migration"
export MEDIA_HOST=media.example.org S3_HOST=objects.example.org MEDIA_BUCKET=noms-smoke
export GARAGE_DATA_DIR="$tmp" GARAGE_ENV_FILE="$tmp/garage.env"
access="GK$(openssl rand -hex 12)"
secret=$(openssl rand -hex 32)
printf 'GARAGE_RPC_SECRET=%s\nGARAGE_DEFAULT_ACCESS_KEY=%s\nGARAGE_DEFAULT_SECRET_KEY=%s\n' \
    "$(openssl rand -hex 32)" "$access" "$secret" > "$GARAGE_ENV_FILE"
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
R2_ACCESS_KEY_ID=$access
R2_SECRET_ACCESS_KEY=$secret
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
{ printf '{\n local_certs\n skip_install_trust\n}\n'; cat deploy/Caddyfile; } > "$tmp/Caddyfile"
export SMOKE_CADDYFILE="$tmp/Caddyfile"
cat > "$tmp/test.yaml" <<'YAML'
services:
  garage:
    volumes:
      - type: volume
        source: smoke_media
        target: /var/lib/garage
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
  proxy:
    image: caddy:2@sha256:4851e54a46b206517c574821bb5cc67f170d2156041e9fbc4c9193b45e84a75b
    ports: !reset []
    networks:
      frontend:
        aliases: ["${MEDIA_HOST}", "${S3_HOST}"]
    volumes:
      - ${SMOKE_CADDYFILE}:/etc/caddy/Caddyfile:ro
volumes:
  smoke_media:
  smoke_db:
YAML
export APP_IMAGE DB_IMAGE
trap cleanup EXIT
"${dc[@]}" up -d --wait db garage
if timeout 30 "${dc[@]}" run --rm --no-deps app; then
    echo 'Unprepared database accepted' >&2; exit 1
else
    status=$?
    [ "$status" -ne 124 ] || { echo 'Unprepared app kept running' >&2; exit 1; }
fi
"${dc[@]}" run --rm migrate
"${dc[@]}" run --rm migrate
"${dc[@]}" up -d --wait --wait-timeout 120 app proxy
sql() { "${dc[@]}" exec -T -e "PGPASSWORD=$runtime" db psql -X -w -h db -U noms_app -d noms -v ON_ERROR_STOP=1 -At "$@"; }
g=("${dc[@]}" exec -T garage /garage)
"${g[@]}" bucket create "$MEDIA_BUCKET"
"${g[@]}" bucket allow --read --write --key "$access" "$MEDIA_BUCKET"
"${g[@]}" bucket website --allow "$MEDIA_BUCKET"
"${dc[@]}" cp proxy:/data/caddy/pki/authorities/local/root.crt "$tmp/ca.crt"
chmod 644 "$tmp/ca.crt"
"${dc[@]}" cp "$tmp/ca.crt" app:/tmp/smoke-ca.crt
object="https://$S3_HOST/$MEDIA_BUCKET/recipes/smoke.png"
signed=("${dc[@]}" exec -T app curl --max-time 15 --cacert /tmp/smoke-ca.crt -fsS --aws-sigv4 aws:amz:us-east-1:s3 --user "$access:$secret" -H "x-amz-content-sha256: UNSIGNED-PAYLOAD")
"${signed[@]}" -X PUT --data-binary 'fixture-image' "$object"
sql <<'SQL'
BEGIN;
INSERT INTO users (username, display_name, email) VALUES ('smoke', 'Smoke Test', 'smoke@example.org');
INSERT INTO recipes (user_id, title) SELECT id, 'Smoke soup' FROM users WHERE username='smoke';
COMMIT;
SQL
"${dc[@]}" down
"${dc[@]}" up -d --wait --wait-timeout 120 db app garage proxy
"${dc[@]}" cp "$tmp/ca.crt" app:/tmp/smoke-ca.crt
test "$(sql -c "SELECT title FROM recipes WHERE id @@@ 'recipe_title_words:soup'")" = 'Smoke soup'
test "$(sql -c "SELECT EXISTS (SELECT FROM vocabulary_entries WHERE dimension='ingredient' AND status='active' AND normalized_label LIKE '%salt%')")" = t
test "$("${signed[@]}" "$object")" = fixture-image
test "$("${dc[@]}" exec -T app curl --max-time 15 --cacert /tmp/smoke-ca.crt -fsS "https://$MEDIA_HOST/recipes/smoke.png")" = fixture-image
"${signed[@]}" -X DELETE "$object"
echo 'Garage signed write, read, delete and website read across recreation passed.'
echo 'Fresh preparation, seeded ingredient lookup and restart persistence passed.'
