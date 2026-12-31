# Bring up Noms staging on Google Cloud

Start in a full checkout of the release commit containing this guide. Use Bash, Git, gcloud, Terraform 1.5+ (1.x), and Docker Buildx on an operator workstation with an amd64-capable builder. The first apply creates billable resources. Use a **new staging project and a dedicated hostname**. The example starts with an e2-medium VM, two 30 GiB disks and one regional IPv4 address. For the proposed e2-micro trial, adjust the VM size and both disk definitions before the first apply. See the [staging Free Tier estimate and sizing test](../roadmap/issues/NOMS-033-gcp-vm-deployment.md#staging-free-tier-estimate).

**Media storage.** Compose runs Garage 2.6.0 in single-node mode. Noms signs requests to its private S3 route through Caddy using HTTPS and region `us-east-1`. Caddy accepts signed S3 requests from the app container’s fixed frontend address. A separate HTTPS media hostname exposes read-only photo objects. Use disposable photos in staging; anyone with a photo URL can read it. Schedule independent off-VM media backups before storing valuable photos.

## 1. Bootstrap the project as its billing and infrastructure owner

Replace the example values and keep this shell open for all workstation steps. Choose a globally unique project ID short enough to append `-pgbackups` as a bucket name.

```bash
export PROJECT=your-unique-staging-project REGION=us-central1 ZONE=us-central1-a
export HOST=staging.example.org BILLING=000000-000000-000000
export OPERATOR=you@example.org
export TF_VAR_project=$PROJECT TF_VAR_region=$REGION TF_VAR_zone=$ZONE
export STATE="$PROJECT-tfstate" VM=noms-staging
export VM_SA="noms-staging-vm@$PROJECT.iam.gserviceaccount.com"
export REGISTRY="$REGION-docker.pkg.dev/$PROJECT/noms"
gcloud auth login
gcloud projects create "$PROJECT"  # add --folder=ID if your organization requires it
gcloud billing projects link "$PROJECT" --billing-account="$BILLING"
gcloud services enable --project="$PROJECT" compute.googleapis.com iam.googleapis.com \
  cloudresourcemanager.googleapis.com serviceusage.googleapis.com storage.googleapis.com \
  artifactregistry.googleapis.com secretmanager.googleapis.com iap.googleapis.com \
  oslogin.googleapis.com iamcredentials.googleapis.com sts.googleapis.com \
  monitoring.googleapis.com logging.googleapis.com billingbudgets.googleapis.com
gcloud auth application-default login
gcloud auth application-default set-quota-project "$PROJECT"
gcloud storage buckets create "gs://$STATE" --project="$PROJECT" --location="$REGION" \
  --uniform-bucket-level-access --public-access-prevention
gcloud storage buckets update "gs://$STATE" --versioning
```

The bootstrap operator needs project creation on the parent, Billing Account User on the billing account, and permission to link billing on the project. Use the newly created project's administrator for the first apply and IAM setup. Keep state bucket access limited to infrastructure administrators. In **Billing → Budgets & alerts → Create budget**, filter to this project, set the agreed monthly amount, choose actual spend thresholds (for example 50%, 90%, 100%), and verify who receives email. A budget sends alerts and spending can continue above it.

## 2. Provision and inspect the staging infrastructure

```bash
tf=(terraform -chdir=infra/gcp/staging)
"${tf[@]}" init -backend-config="bucket=$STATE" -backend-config="prefix=noms/staging"
"${tf[@]}" validate
"${tf[@]}" plan -out=staging.plan
"${tf[@]}" apply staging.plan
IP=$("${tf[@]}" output -raw public_ip)
gcloud compute instances describe "$VM" --project="$PROJECT" --zone="$ZONE" \
  --format='table(name,status,disks.deviceName,disks.autoDelete)'
```

Check that the data disk is attached as `noms-data` with auto-delete disabled. Terraform creates the VM, dedicated VPC and subnet, targeted firewall rules, static IP, registry, backup bucket, secret containers and VM identity. The VM can pull images and read its staging secrets. The backup bucket starts empty. Repeat deployments use the same backend and prefix. Keep saved plans and local Terraform state out of Git.

For a human host administrator, grant IAP tunnel access, OS Admin Login, Compute Viewer (to locate the VM), and permission to use the attached VM identity. Project-scoped bindings below assume the dedicated staging project. Organization-external users also need OS Login External User at the organization.

```bash
for role in iap.tunnelResourceAccessor compute.osAdminLogin compute.viewer; do
  gcloud projects add-iam-policy-binding "$PROJECT" --member="user:$OPERATOR" --role="roles/$role"
done
gcloud iam service-accounts add-iam-policy-binding "$VM_SA" --project="$PROJECT" \
  --member="user:$OPERATOR" --role=roles/iam.serviceAccountUser
sshvm=(gcloud compute ssh "$VM" --project="$PROJECT" --zone="$ZONE" --tunnel-through-iap)
scpvm=(gcloud compute scp --project="$PROJECT" --zone="$ZONE" --tunnel-through-iap)
"${sshvm[@]}" --command='hostname; lsblk -f'
```

## 3. Publish the release images and prepare configuration

Run on the workstation using an identity with Artifact Registry Writer on the staging repository. Use the full checkout so the app build includes the frontend, migrations and seeds.

```bash
TAG=$(git rev-parse HEAD)
gcloud auth configure-docker "$REGION-docker.pkg.dev"
docker buildx build --platform linux/amd64 --push -t "$REGISTRY/app:$TAG" .
docker buildx build --platform linux/amd64 --push -t "$REGISTRY/postgres:$TAG" docker/postgres
for image in app postgres; do
  gcloud artifacts docker images describe "$REGISTRY/$image:$TAG" --format='value(image_summary.digest)'
done
docker buildx imagetools inspect caddy:2
```

Use the top-level digest from each result. In a private directory outside the checkout, copy `compose.env.example` to `compose.env`. Fill in both image repositories, the three **64-character digest values without the sha256 prefix**, and `PUBLIC_HOST`. Keep the example VM paths and DB names for the commands below. Set MEDIA_HOST, S3_HOST and MEDIA_BUCKET in compose.env. Add A records for all three hostnames pointing to `$IP`; remove any stale AAAA record. Use DNS-only resolution for initial Caddy certificate issuance.

Register a Google web OAuth client and a GitHub OAuth App for staging. Set their callback URLs to `https://HOST/auth/google/callback` and `https://HOST/auth/github/callback`, replacing HOST. Configure Google test users if the OAuth consent screen is in testing. Generate garage.env in your private directory with the commands below. Leave R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY out of the initial app.env; the first-install block adds the generated pair. Follow compose.env.example for the two HTTPS URLs and bucket name. Keep the RPC secret exclusive to Garage.

Leave `NOMS_STAGING_LOGIN_ENABLED` and `NOMS_STAGING_LOGIN_SECRET` unset on GCP. The special test login checks the Railway project, service, environment and origin. Enabling it on GCP causes startup validation to fail. The staging banner uses the same Railway check and stays hidden on GCP. Use ordinary Google or GitHub OAuth behind the staging access gate.

Compose sets `NOMS_ENV=production`, derives `BASE_URL` from `PUBLIC_HOST`, and sets `TRUSTED_PROXIES` to Caddy’s fixed `PROXY_IP`. Leave `COOKIE_DOMAIN` unset for host-only session cookies.

In the private directory, create `app.env`, `migration.env`, and `owner-password` using the exact keys and endpoint values in the comments of the template. Generate separate values with `openssl rand -hex 32` for the session secret and both database passwords. Write the raw owner password as a single line. Both env files use the identical runtime URL. Only migration.env also receives the owner URL. Upload these files without putting their contents in shell arguments.

For transactional emails and opt-in newsletters, leaving `NOMS_EMAIL_PROVIDER` unset keeps the background worker in `log` mode (no outbound emails). To enable live delivery via Resend, verify the sending domain in Resend DNS first and add `NOMS_EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, `NOMS_EMAIL_FROM` (matching the verified domain, e.g. `Noms <notifications@nomsrecipes.com>`), and optionally `NOMS_EMAIL_REPLY_TO` to `app.env`. Keep `RESEND_API_URL` unset (or `https://` only) in production.

```bash
export PRIVATE=/absolute/path/to/private-directory
chmod 700 "$PRIVATE"
umask 077
# First installation only. Keep these values on subsequent releases.
( set -C; printf 'GARAGE_RPC_SECRET=%s\nGARAGE_DEFAULT_ACCESS_KEY=GK%s\nGARAGE_DEFAULT_SECRET_KEY=%s\n' \
    "$(openssl rand -hex 32)" "$(openssl rand -hex 12)" "$(openssl rand -hex 32)" > "$PRIVATE/garage.env" )
# Immutable first-install key pair, shared only by the app and its Garage bucket.
source "$PRIVATE/garage.env"
if ! grep -q '^R2_ACCESS_KEY_ID=\|^R2_SECRET_ACCESS_KEY=' "$PRIVATE/app.env"; then
  printf 'R2_ACCESS_KEY_ID=%s\nR2_SECRET_ACCESS_KEY=%s\n' "$GARAGE_DEFAULT_ACCESS_KEY" "$GARAGE_DEFAULT_SECRET_KEY" >> "$PRIVATE/app.env"
fi
chmod 600 "$PRIVATE"/*
for pair in 'garage-env garage.env' 'app-env app.env' 'migration-env migration.env' 'owner-password owner-password'; do
  read -r secret filename <<< "$pair"
  gcloud secrets versions add "noms-$secret" --project="$PROJECT" --data-file="$PRIVATE/$filename"
done
"${scpvm[@]}" compose.production.yaml deploy/garage.toml deploy/Caddyfile "$PRIVATE/compose.env" "$VM:~/"
```

## 4. Prepare the host and mount the database disk

Connect with `"${sshvm[@]}"`. Run the following on the VM. Inspect the named device and confirm it is the new empty 30 GiB data disk. **Run mkfs only once, on the confirmed empty disk.** For a reattached database disk, skip formatting and mount its existing filesystem.

```bash
disk=/dev/disk/by-id/google-noms-data
lsblk -f "$disk"
sudo wipefs -n "$disk"
# First installation on a verified blank disk only:
sudo mkfs.ext4 "$disk"
```

```bash
sudo mkdir -p /mnt/noms
uuid=$(sudo blkid -s UUID -o value "$disk")
echo "UUID=$uuid /mnt/noms ext4 defaults 0 2" | sudo tee -a /etc/fstab
sudo mount /mnt/noms
findmnt /mnt/noms
mountpoint -q /mnt/noms && sudo mkdir -p /mnt/noms/postgres
# First install only: reserve a bounded 2 GiB media filesystem on the data disk.
# Check available space for PostgreSQL and resize this allocation for your workload.
sudo mkdir -p /mnt/noms/garage
if sudo test ! -e /mnt/noms/garage.ext4; then
  sudo fallocate -l 2G /mnt/noms/garage.ext4 && sudo mkfs.ext4 -F /mnt/noms/garage.ext4
fi
echo '/mnt/noms/garage.ext4 /mnt/noms/garage ext4 loop,x-systemd.requires-mounts-for=/mnt/noms 0 0' | sudo tee -a /etc/fstab
sudo mount /mnt/noms/garage
findmnt /mnt/noms/garage
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 apache2-utils
sudo install -d -m 755 /etc/systemd/system/docker.service.d
printf '[Unit]\nRequiresMountsFor=/mnt/noms /mnt/noms/garage\n' | sudo tee /etc/systemd/system/docker.service.d/noms.conf
sudo systemctl daemon-reload
sudo systemctl enable --now docker
sudo systemctl restart docker
sudo install -d -m 700 /etc/noms
sudo install -m 600 ~/compose.env /etc/noms/compose.env
sudo install -d -m 700 /etc/noms/deploy
sudo install -m 644 ~/garage.toml ~/Caddyfile /etc/noms/deploy/
sudo install -m 644 ~/compose.production.yaml /etc/noms/compose.production.yaml
```

The fstab entry is a one-time step. The Docker unit dependency also covers containers that Docker restarts automatically. On the Google Ubuntu image check `gcloud version` (install the Google Cloud CLI if absent). As root, fetch credentials with the VM service account and configure the registry helper. Replace PROJECT and REGION below with the actual values.

```bash
sudo -i
cd /etc/noms
export PROJECT=your-unique-staging-project REGION=us-central1
umask 077
for pair in 'garage-env garage.env' 'app-env app.env' 'migration-env migration.env' 'owner-password owner-password'; do
  read -r secret filename <<< "$pair"
  gcloud secrets versions access latest --secret="noms-$secret" --project="$PROJECT" --out-file="$filename"
done
# The postgres UID must be able to read this individual bind-mounted secret.
# Its parent directory on the host remains root-only.
chmod 0444 owner-password
gcloud auth configure-docker "$REGION-docker.pkg.dev" --quiet
```

## 5. Gate staging and deploy

Continue in the root shell in /etc/noms. Caddy can request the TLS certificate on the public ports. Require a staging password before forwarding requests, including the browser OAuth callbacks. Generate a bcrypt hash interactively, then configure Caddy to remove the gateway credential before proxying.

```bash
hash=$(htpasswd -nBC 12 tester | cut -d: -f2-)
cat > staging.caddy <<EOF_CADDY
basic_auth {
    tester $hash
}
request_header -Authorization
header X-Robots-Tag "noindex"
EOF_CADDY
cat > staging.yaml <<'YAML'
services:
  proxy:
    volumes:
      - ./staging.caddy:/etc/caddy/site.d/staging.caddy:ro
YAML
dc=(docker compose --project-name noms --env-file compose.env -f compose.production.yaml -f staging.yaml)
"${dc[@]}" config --quiet
"${dc[@]}" --profile release pull
"${dc[@]}" up -d --wait garage
# compose.env and garage.env here contain the simple shell-safe values from this guide.
source compose.env
source garage.env
g=("${dc[@]}" exec -T garage /garage)
"${g[@]}" bucket info "$MEDIA_BUCKET" || "${g[@]}" bucket create "$MEDIA_BUCKET"
"${g[@]}" bucket allow --read --write --key "$GARAGE_DEFAULT_ACCESS_KEY" "$MEDIA_BUCKET"
"${g[@]}" bucket website --allow "$MEDIA_BUCKET"
"${dc[@]}" up -d --wait db && "${dc[@]}" run --rm migrate && "${dc[@]}" up -d --wait app proxy
"${dc[@]}" ps
```

Use Caddy 2.8 or later for `basic_auth`. Keep the registry image digests and secret version numbers with the release record. On subsequent releases, serialize deployment and review migration compatibility before repeating the commands.

## 6. Connect GitHub without a service-account key

On the workstation, use the project bootstrap identity. The example gives a staging GitHub environment permission to **publish images**. Deployment remains the human IAP step above until a restricted host deployment command and workflow are reviewed.

```bash
REPO=SamKoCPSC/Noms
REPO_ID=$(gh api "repos/$REPO" --jq .id)
NUMBER=$(gcloud projects describe "$PROJECT" --format='value(projectNumber)')
POOL=noms-github
PUBLISHER="noms-publisher@$PROJECT.iam.gserviceaccount.com"
gcloud iam service-accounts create noms-publisher --project="$PROJECT"
gcloud iam workload-identity-pools create "$POOL" --project="$PROJECT" --location=global --display-name="Noms GitHub"
gcloud iam workload-identity-pools providers create-oidc staging --project="$PROJECT" --location=global \
  --workload-identity-pool="$POOL" --display-name="Staging releases" \
  --issuer-uri=https://token.actions.githubusercontent.com \
  --attribute-mapping='google.subject=assertion.sub,attribute.repository_id=assertion.repository_id' \
  --attribute-condition="assertion.repository_id=='$REPO_ID' && assertion.sub=='repo:$REPO:environment:staging' && assertion.ref=='refs/heads/main'"
gcloud iam service-accounts add-iam-policy-binding "$PUBLISHER" --project="$PROJECT" \
  --member="principalSet://iam.googleapis.com/projects/$NUMBER/locations/global/workloadIdentityPools/$POOL/attribute.repository_id/$REPO_ID" \
  --role=roles/iam.workloadIdentityUser
gcloud artifacts repositories add-iam-policy-binding noms --location="$REGION" --project="$PROJECT" \
  --member="serviceAccount:$PUBLISHER" --role=roles/artifactregistry.writer
```

In GitHub, create the **staging** environment, restrict deployment branches to main and configure reviewers. A publishing job must declare `environment: staging`, `contents: read`, and `id-token: write`. Pass `projects/NUMBER/locations/global/workloadIdentityPools/noms-github/providers/staging` and the publisher email to the Google GitHub Actions auth action. Use the numeric project number in the provider path. The VM uses its own reader identity.

## 7. Verify before moving to production

From outside the VM, verify HTTP redirects to HTTPS, an unauthenticated HTTPS request returns 401, and the staging credentials open the site. Sign in through Google and GitHub. Upload a photo through the recipe editor, save the recipe, and confirm both the full image and its thumbnail load from the configured media hostname. Search for the recipe and record its URL. Reboot the staging VM, reconnect over IAP, check `findmnt /mnt/noms` and Compose health, and repeat the recipe search and photo read.

The provisioned backup bucket still needs pgBackRest, WAL archiving, independent version-retaining media backups and scoped backup access. Complete the isolated restore drill, monitoring, cost and memory checks, and release automation in checkpoints 5–8 before provisioning production. Keep staging accessible for the rehearsal only as long as intended. Stopping the VM leaves disks and the reserved IP billable. Review a Terraform destroy plan before teardown; the database disk and backup bucket have destruction protection. The state bucket, project, billing budget and manually bootstrapped federation are managed separately.

[Migration plan and production acceptance checks](../roadmap/issues/NOMS-033-gcp-vm-deployment.md)

## Automatic app releases on the running staging VM

The live VM uses the existing GitHub CI release job and GHCR. A root-owned
systemd timer checks main every five minutes and deploys its SHA-tagged image
by digest after the matching CI run succeeds. This staging setup uses
`/etc/noms/app-compose.yaml` and the `noms-staging-app` Compose project.
The staging VM needs outbound access to the public GitHub API and GHCR.

The dual-host check requires both Caddy app routes. Before DNS cutover, configure the canonical route with Caddy internal TLS and place its public root certificate at `/etc/noms/canonical-preview-root.crt`. The canonical check uses loopback with explicit TLS verification. After public certificate issuance, archive that file to switch to the reserved GCP address with public trust. Check ordinary public DNS separately during cutover.

Install from a reviewed checkout on the VM:

```sh
sudo install -m 0755 scripts/check-staging-origins /usr/local/sbin/noms-check-staging-origins
sudo /usr/local/sbin/noms-check-staging-origins
sudo install -m 0755 scripts/deploy-staging-app /usr/local/sbin/noms-deploy-staging
sudo install -m 0644 deploy/noms-staging-deploy.{service,timer} /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now noms-staging-deploy.timer
sudo systemctl list-timers noms-staging-deploy.timer
sudo journalctl -u noms-staging-deploy.service -n 25 --no-pager
```

The release command serializes runs, checks database input compatibility,
recreates the app, waits for container health and verifies an authenticated
HTTP 200 through Caddy. The canonical Compose definition changes only after
the trial passes. A failed trial restores the prior app. After a successful
rollback, the failed revision and CI run are held in
`/etc/noms/staging-release-failed`. After correcting the cause, remove that
marker and start the service to retry. The last successful revision, digest
and GitHub run ID are in `/etc/noms/staging-release`.

When migrations or vocabulary data change, the timer leaves the live app
running and reports a migration hold. Pause the timer, review the migration,
backup and rollback requirements, and complete the release using the VM's
database preparation procedure before updating the pinned app image and
resuming the timer. To pause future checks use
`sudo systemctl disable --now noms-staging-deploy.timer`; inspect
`systemctl status noms-staging-deploy.service` for any rollout already in progress.
