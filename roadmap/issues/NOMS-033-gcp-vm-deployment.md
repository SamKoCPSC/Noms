# NOMS-033: GCP VM Deployment and Railway Migration

**Status:** 🟡 In Progress
**Phase:** Production infrastructure
**Created:** 2026-12-05
**Related work:** NOMS-021 production readiness; revalidate deployment gates before public launch

## Objective

Move Noms from Railway to Google Cloud Compute Engine, running the app, PostgreSQL with its search extensions, and Garage in separate containers on one VM per environment. Establish staging first, then production, with repeatable provisioning,
CI/CD, backups, recovery procedures, and monitoring.

Noms is unreleased and has no users or critical data to preserve. Start with a
fresh database and intentional seed data; a historical Railway database migration
is not required. Host recipe photos on the VM initially. Use staging to learn the operational workload and measure cost before considering a managed object store.

## Staging evidence through December 8, 2026

The GCP rehearsal uses `gcp-staging.nomsrecipes.com`. The numbered steps below refer to the operator’s annotated HTML staging runbook. Production and the canonical staging hostname have separate acceptance checks.

- [x] **Host and database (steps 1–17).** Provisioned the Iowa e2-micro with IAP SSH, Docker and a UUID-mounted data disk. Verified a BM25 query, applied the schema and runtime grants, seeded 13,617 vocabulary entries and queried the database as `noms_app`.
- [x] **DNS, HTTPS and media (steps 21–44).** Cloudflare’s authoritative servers returned the reserved address for the parallel app, media and S3 names. Caddy served their certificates. Verified a signed Garage upload and public HTTPS read, then uploaded a photo through the recipe editor and fetched the saved image without app credentials.
- [x] **Authentication (steps 39–50).** GitHub sign-in survived reload. Linked Google to the same account, signed out, signed back in with Google and reloaded the authenticated dashboard.
- [x] **Automatic staging releases (steps 51–64).** The five-minute VM timer waited for passing main CI and deployed the matching GHCR digest. PR #183 produced commit `3da4326`, verified healthy over HTTPS with the database, Garage and Caddy still running. This is the implemented staging path for CP5. [CI run 48142957241](https://github.com/SamKoCPSC/Noms/actions/runs/48142957241) · [Deployment procedure](../../docs/gcp-staging-bootstrap.md#automatic-app-releases-on-the-running-staging-vm)
- [x] **Off-VM backups and isolated recovery (steps 65–82).** Verified pgBackRest full and differential backups, WAL archiving and scheduled Garage copies. Recovered PostgreSQL to a named restore point, found the recipe using pg_search, rebuilt Garage and read the matching image. The drill used a separate recovery target.
- [x] **Budget and alert delivery (steps 83–104).** Verified a CA$10 monthly project budget. The low-traffic estimate including monitoring was CA$7.10 before tax. App, disk and backup probes were enabled. A temporary content mismatch triggered incident and recovery emails for the same incident while live regional app checks passed. Removed the test resources and checked the homepage and all three probes.

## Cutover checklist for staging.nomsrecipes.com

- [x] **Reboot and persistence (runbook steps 105–111).** Confirmed a new boot ID, identical data and Garage filesystem UUIDs, the same private recipe search result, and an identical HTTPS photo checksum. All three probes passed within 2 min 33 s of requesting reboot. Root/data/media free space was 7.6/14/1.8 GiB before and after. Available RAM was 380/406 MiB with no swap.
- [x] **Seeded search and e2-micro memory rehearsal (steps 112–116).** Selected seeded garlic in the editor. A 2400 × 2400 JPEG upload and draft save left at least 358.1 MiB available. Building the deployed BM25 definition on 5,000 synthetic recipes took 2.061 s and left at least 315.2 MiB available. Each workload ran separately. The live index remained valid after the scratch transaction rolled back.
- [x] **Record the Railway rollback baseline (steps 117–118).** Cloudflare app record was CNAME `staging` → `qxdsakyx.up.railway.app`, Proxied, Auto TTL. Railway’s BASE_URL was `https://staging.nomsrecipes.com`. Matched the configured clients to GitHub **Noms-Staging** and Google **Noms** and verified the canonical callback on each. Preserve Railway’s domain binding, verification TXT, credentials and R2 media.
- [x] **Canonical origin and release checks (steps 120–128).** Both GCP OAuth clients retain their parallel callbacks and accept their canonical callbacks. Caddy serves both app names. The installed release smoke check and monitoring collector exercise the tester gate on both hosts. The running app uses `BASE_URL=https://staging.nomsrecipes.com`.
- [x] **Canonical staging cutover complete (steps 127–136).** Both Cloudflare authorities returned the DNS-only A record for `35.209.145.197` (Auto TTL). Public TLS passed, the anonymous tester gate returned 401, and the authenticated check returned 200. GitHub and Google each signed into the same account and survived reload. Private search found the existing recipe and its photo. A fresh private draft retained its uploaded photo after reload, and the full WebP returned HTTPS 200. The app, disk and backup probes passed.

### Before retiring Railway staging

Railway remains the fallback. Keep its app, database, custom domain, verification TXT, OAuth registrations and R2 media available until an explicit retirement decision.

- [ ] **Set the observation window and name the rollback owner.** Record the end time and who makes the go/no-go decision. GCP receives canonical staging writes. Before fallback, pause writes and record which post-switch recipes, drafts and media to copy or explicitly discard. The two stores are independent.
- [ ] **Verify a normal release after cutover.** Record the next CI-tested main commit, the digest deployed by the VM timer, and the dual-host smoke result. The installed check passed during cutover; an earlier timer deployment was verified on the parallel hostname.
- [ ] **Review the full observation window.** Check app, disk and backup probe history and incidents, and confirm successful scheduled PostgreSQL/WAL and Garage backups covering post-switch writes. The earlier isolated restore passed. The December 8 spot check reached the canonical gate at the reserved IP with valid TLS and all three external probes returned their expected success markers.
- [ ] **Sign off on fallback and retirement scope.** Recheck the Railway domain binding, rollback DNS target and access to the old services against steps 117–119. Record any Railway-only data to retain and confirm the scope is staging before decommissioning. If reverting, restore the saved proxied CNAME and verify both sign-ins and a Railway-backed photo on the canonical host.

### Remaining work before production

The broader CP1–CP8 criteria below remain open where they require additional evidence. Outstanding rehearsals include provisioning from versioned configuration, media portability and deleted-photo recovery on a clean VM using the recorded database image, measured database RPO/RTO and media backup age, monthly restore drills, and failed/concurrent deployment and compatible rollback tests. Complete the broader search, CRUD, import, visibility and quota tests, maintenance procedures, production isolation and promotion, and NOMS-021 launch gates before their respective production milestones.

## Architecture and operating limits

- Separate staging and production VMs, preferably in separate GCP projects, with
  independent databases, credentials, OAuth configuration, backup buckets, and media
  buckets. Staging must not be a replica of production.
- Each VM runs a supported Ubuntu LTS release, Docker Engine and Compose, a Caddy
  HTTPS reverse proxy, one Noms application replica, PostgreSQL, and single-node Garage. Run migrations
  and backups as dedicated tasks. Build images in CI, not on the serving VM.
- Use the repository's pinned PostgreSQL image and extension set: `pg_search`,
  `pg_trgm`, `vector`, `timescaledb`, `pg_cron`, and `pgcrypto`. Verify current pins
  and compatibility during implementation; preserve existing search behavior.
- Store PostgreSQL data on a separate persistent disk. Keep backups outside the VM
  in Cloud Storage for both PostgreSQL and media. Give media a separate persistent disk or a hard filesystem quota on the data disk. Reserve space for PostgreSQL and alert before either allocation fills.
- Try an e2-micro for hobby staging first. Keep the e2-medium as the fallback. Size production separately, starting with a 2 vCPU / 8 GiB candidate.
- This topology has a single point of failure per environment. Reboots, maintenance,
  and app migrations can cause downtime. Automatic container restarts and backups
  do not provide multi-zone high availability.
- Start with vertical scaling. Before adding application replicas, remove the
  process-local OAuth rate-limit and media-lock constraints. Moving PostgreSQL to
  its own VM is a later capacity option; replication and automatic failover require
  a separately designed HA project.

## Staging Free Tier estimate

December 2026 planning estimate in USD for Iowa (`us-central1`), assuming 730 running hours per month, unused billing-account allowances, and no trial credits.

| Staging configuration | Estimated monthly VM, disk and IPv4 cost |
| --- | --- |
| First trial: one non-Spot e2-micro (1 GiB RAM), boot and data disks totaling at most 30 GB of `pd-standard`, one in-use public IPv4 | About **$3.65** for IPv4. Eligible compute and disk usage fit the ongoing Free Tier. |
| Current Terraform: e2-medium (4 GiB RAM), 30 GB boot disk, 30 GB balanced database disk, one in-use public IPv4 | About **$31–34**: $24.46 compute, $3 balanced disk, $0–3 boot disk depending on type and allowance, and $3.65 IPv4. |

The compute allowance covers one e2-micro's worth of monthly hours across eligible regions (Iowa, Oregon and South Carolina). The 30 GB-month disk allowance is shared across eligible standard disks. Allow for Docker images, PostgreSQL indexes and photos within that space. The Compute Engine allowance includes 1 GB/month of eligible outbound traffic; about 1,000 uncached 1 MB photo downloads alone would consume it. Price off-VM backups, registry storage and excess traffic separately. Recheck rates and account usage before provisioning. [Free Tier](https://docs.cloud.google.com/free/docs/free-cloud-features) · [Compute](https://cloud.google.com/products/compute/pricing/general-purpose) · [Disks](https://cloud.google.com/compute/disks-image-pricing) · [Network](https://cloud.google.com/vpc/network-pricing)

Before the first apply, select the trial VM size and standard disk types and sizes in Terraform. Build images off-host. On the micro, run the full stack through database seeding, search index creation, photo upload and retrieval, and an off-VM backup. Record peak memory, swap activity, free disk space and responsiveness. If processes run out of memory or sustained swapping makes staging unusable, repeat on the e2-medium. For occasional use, 100 running hours on the medium costs about $3.35 in compute; disks and the reserved IPv4 continue accruing charges while stopped.

## Implementation checkpoints

### CP1: Confirm deployment inputs and provision infrastructure
Follow the [staging bootstrap runbook](../../docs/gcp-staging-bootstrap.md) for the first GCP deployment.

- Record region/zone, staging and production domains, GCP projects, monthly budget,
  alert recipients, and acceptable downtime. Estimate compute, persistent disk,
  public IP, backups, registry, logs, and network egress before provisioning.
- Name the bootstrap owner who creates the projects, links billing, and establishes
  remote Terraform state and GitHub federation. Record which steps require that
  owner's credentials. Give interactive agents a staging-only identity and require
  human approval for production deployments.
- Version Terraform infrastructure and host bootstrap configuration. Secure remote
  Terraform state and avoid placing secret values in configuration or state.
- Provision VMs, separate database disks, static public IPs, Artifact Registry,
  Secret Manager, Cloud Storage backup buckets, service accounts, and budget alerts.
- Enable appropriate Shielded VM features, production deletion protection, and
  data-disk retention when deleting or replacing the VM.
- Expose only HTTP/HTTPS publicly. Use OS Login and IAP for SSH administration;
  restrict SSH ingress to IAP. Do not expose PostgreSQL or app container ports.
- Give each VM and deployment identity only the permissions needed for its own
  environment. Retrieve secrets at runtime without writing them into images/logs.
- Verify a clean environment can be recreated from versioned configuration.

### CP2: Create the production container stack

- Add a production Compose definition separate from the development stack, which
  contains mocks and development credentials. Pin images by immutable digest.
- Configure Caddy routing and certificate persistence, internal container networks,
  health checks, restart policies, resource limits, and bounded log rotation.
- Run the application as non-root and do not mount the Docker socket into it.
  Leave sufficient memory and disk headroom for PostgreSQL and search index builds.
- Mount the data disk by stable identity. Make systemd startup depend on that mount
  and fail closed if it is absent, preventing PostgreSQL from initializing an empty
  database on the boot disk. Never run volume-removing Compose commands in deployment.
- Verify reboot recovery, certificate persistence, and database persistence.

### CP3: Adapt configuration and database deployment

- Enforce `NOMS_ENV=production` in both deployed environments and follow
  [production security requirements](../../docs/production-security.md): HTTPS
  `BASE_URL`, strong session secrets, real OAuth configuration, and separate runtime
  and migration database roles. Prefer host-only cookies.
- Replace Railway-specific proxy assumptions with the actual trusted reverse proxy
  addresses. Sanitize forwarded headers and verify client identity/rate limiting.
- Move schema application from ordinary app startup to an explicit, serialized
  deployment migration task. Preserve fail-closed schema and privilege verification;
  do not bypass startup checks by merely setting a migration marker.
- Review the schema plan against the actual target database before application.
  Use fail-fast SQL execution, bounded locks/timeouts, and one migration executor.
- Separate extension bootstrap/upgrades from routine application schema changes.
  Keep database-owner credentials out of the running app's environment.
- On an empty database, exercise extension bootstrap, schema application, grants,
  and the existing `seed-vocabulary` step. Then start the app with its runtime
  database credential alone and verify seeded ingredient search works.
- Validate runtime privileges, connection budgets, cleanup schedules, and all
  required extensions against the deployed database image.

### CP4: Configure domains, HTTPS, and external integrations

- Configure DNS, automatic certificate issuance/renewal, HTTPS redirects, and exact
  Google/GitHub OAuth callback URLs for each environment.
- Use Garage (AGPLv3) in single-node mode with replication factor one. Measure peak memory alongside PostgreSQL and verify the application photo workflow in staging. Pin its image by digest, mount its persistent data, and verify the correct mount before startup. Keep the management interface private.
- Use an environment-specific bucket and scoped application credentials. Route public photo reads through Caddy on a project-controlled HTTPS media hostname. Test signed requests, browser uploads and CORS against the actual client flow. Preserve stable object keys and public URLs.
- In staging, copy sample objects to the existing development MinIO instance or another S3-compatible service, check sizes and checksums, switch the endpoint and media routing, then open an existing recipe and test a new upload. Switch back after the drill. Record the steps for a later move if costs, availability needs or maintenance effort change.
- If the staging banner is needed on GCP, give its display a separate deployment setting. Keep the Railway-only test-login authorization independent and disabled on GCP.
- Protect staging with an access gate compatible with OAuth redirects. Add noindex
  as a discovery precaution, not as access control.
- Verify authentication, logout, cookies, media upload/read/delete, and proxy behavior.

### CP5: Implement GitHub Actions CI/CD

- Retain existing CI gates and run required checks against the exact release commit.
  Build the application image once, push to Artifact Registry, deploy its digest to
  staging, and promote the same tested digest to production after approval.
- Authenticate GitHub Actions with OIDC Workload Identity Federation, restricting
  trust to the repository and approved deployment contexts. Use separate staging
  and production identities; avoid long-lived service-account keys.
- Use a controlled deployment script over IAP/SSH. Serialize releases per environment,
  reject stale deployments, pre-pull images, and record current image/schema state.
- Document the commands the IAP/SSH deploy identity may run and who may change
  the deployment script and Compose files. Treat Docker group membership as host
  root access when assigning these permissions.
- Add a workflow to publish the tested PostgreSQL/search image to Artifact Registry.
  Deploy the same database digest proven in staging. Record the digest in release
  records and backup recovery instructions, and retain it for the recovery window.
- Before schema changes, confirm backup/WAL health and review migration compatibility.
  Drain or stop the old app for incompatible migrations, run migrations once, start
  the candidate, and verify readiness plus smoke tests before restoring traffic.
  Keep PostgreSQL running during ordinary application deployments.
- Roll back the application digest only when the database schema remains compatible.
  Failed schema changes require a documented forward fix or recovery procedure;
  reverting an image does not revert a migration.
- Keep PostgreSQL/extension upgrades in a separate reviewed workflow. Test failed
  deployments, concurrent deployment attempts, and compatible app rollback.

### CP6: Automate backups and prove recovery

- Configure pgBackRest with Cloud Storage, weekly full backups, daily differential
  backups, continuous WAL archiving, and at least 14 days of recoverability.
- Coordinate backup retention with WAL retention; do not apply bucket lifecycle rules
  that independently delete files needed for recovery. Protect backup access with
  narrowly scoped credentials and document deletion/recovery safeguards.
- Alert on failed or stale backups, WAL archive failures, and low disk space. WAL
  accumulation during archive outages must be included in capacity monitoring.
- Target RPO under 15 minutes and RTO under two hours initially; treat these as goals
  until measured. Document the actual result of an isolated point-in-time restore.
- Retain compatible PostgreSQL/extension images and restore instructions for roles,
  configuration, secrets, and cron jobs. Verify search results after restore.
- For the first drill, pull the recorded database image digest onto a clean VM.
  Schedule independent, version-retaining media backups to Cloud Storage. Set the backup frequency and retention to cover the agreed media recovery window, alert on missed copies, and ensure a source deletion cannot erase recoverable versions. In staging, upload a photo to a recipe, record the restore point,
  then delete the photo. Restore the database and media to isolated targets and open
  the recipe to verify its photo loads. Give the drill and its cleanup jobs access
  only to drill resources.
- Schedule monthly isolated restore drills and clean up drill resources afterward.
  Record media backup age and measured restore time separately; database backups do not contain media objects.
- Once real user data exists, do not copy production data into staging by default.

### CP7: Establish monitoring and maintenance

- Configure HTTPS/readiness monitoring and alerts for VM memory/disk, container
  restarts, database connections, slow queries, backup/WAL health, cleanup jobs,
  certificate expiry, and spending. Set log retention and redact sensitive values.
- Document monthly OS/container patch review, maintenance-window reboots, PostgreSQL
  minor/extension update testing, autovacuum/index-growth checks, and capacity review.
- Treat major PostgreSQL upgrades as planned migrations with extension compatibility
  and restore validation. Do not automatically deploy new database image tags.
- Write runbooks for a full disk, app failure, database failure, lost VM, failed
  migration, certificate failure, secret rotation, and restoration from backups.
- Confirm alerts reach an owner; automation must surface failures requiring judgment.

### CP8: Validate production and cut over from Railway

- Deploy and validate staging before creating the equivalent production stack.
  Complete NOMS-021's production release gates before public launch.
- Before provisioning production, build staging from an empty project using the
  documented bootstrap. Seed vocabulary, sign in, create a recipe with a photo,
  and find it through search. Reboot the VM and repeat the search and photo read.
  Record the monthly cost estimate and peak memory during a representative search
  index build. Approve the VM size or resize and repeat before proceeding.
- Test OAuth/logout, recipe CRUD and imports, visibility rules, user/recipe/collection
  search including phrase and n-gram behavior, uploads/quotas/deletion, and cleanup.
- Test representative load, reboot persistence, failed deployment, rollback, and an
  isolated database restore. Record resource headroom and measured recovery times.
- Initialize production with reviewed seed data, validate on a temporary hostname,
  then update final DNS/OAuth configuration and run post-cutover smoke tests.
- Keep Railway available for a defined observation period, then retire its services
  and credentials after GCP validation. Once GCP accepts writes, switching back to
  Railway requires data reconciliation; DNS reversal alone is not a safe rollback.

## Acceptance criteria

- [ ] The staging rehearsal passes before production provisioning, with cost and
  peak memory during uploads and index builds recorded. Compare VM sizing, disks, backups and photo egress with managed storage at the observed usage.
- [ ] Fresh database bootstrap and vocabulary seeding succeed, and the app starts
  and serves search with only its runtime database credential.
- [ ] Existing photo URLs survive the staging portability drill, and the media quota or separate disk protects database capacity.
- [ ] A clean-VM restore using the recorded database digest recovers a recipe and
  its deleted photo within the documented database and media recovery windows.
- [ ] Infrastructure and host setup are reproducible from versioned configuration.
- [ ] Staging and production have independent VMs, persistent storage, and secrets.
- [ ] Only the HTTPS proxy is publicly reachable; PostgreSQL remains private.
- [ ] All existing database extensions and search behavior work on the pinned image.
- [ ] The app, database and object store recover correctly after reboot without silent empty initialization.
- [ ] CI deploys a tested immutable image to staging and promotes that digest to production.
- [ ] Migration serialization, deployment failure handling, and compatible rollback are tested.
- [ ] Backups and WAL archiving are monitored, and an isolated restore has measured RPO/RTO.
- [ ] Monitoring reaches an owner and maintenance/recovery runbooks are usable.
- [ ] Production release gates and end-to-end smoke tests pass before Railway retirement.
- [ ] Actual operating costs, sizing, downtime expectations, and scaling triggers are recorded.

## Out of scope

- Multi-zone HA, automatic database failover, cross-region replication, or Kubernetes.
- Replacing PostgreSQL search with a separate search engine or migrating to Cloud SQL.
- A production cutover to a managed object store or preservation of disposable Railway development data.
- Provisioning or changing live infrastructure as part of the roadmap-documentation PR.

## Implementation references

- [Garage single-node configuration](../../deploy/garage.toml), [HTTPS media routes](../../deploy/Caddyfile), and [Garage documentation](https://garagehq.deuxfleurs.fr/documentation/).
- [Existing application image](../../Dockerfile), [database image](../../docker/postgres/Dockerfile),
  [extension bootstrap](../../migrations/extensions.sql), and [startup script](../../entrypoint.sh).
- [Existing CI](../../.github/workflows/ci.yml) and
  [production readiness task](NOMS-021-production-readiness-follow-ups.md).
- [IAP SSH access](https://docs.cloud.google.com/compute/docs/connect/ssh-using-iap),
  [OS Login](https://docs.cloud.google.com/compute/docs/oslogin/set-up-oslogin), and
  [deployment pipeline federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines).
- [pgBackRest user guide](https://pgbackrest.org/user-guide.html) and
  [configuration reference](https://pgbackrest.org/configuration.html).

### Rehearse production Compose locally

Build the images and run the smoke test from the repository root with Docker Compose 2.24.4 or later.

```sh
docker build -t noms-app:smoke .
docker build -t noms-db:smoke docker/postgres
APP_IMAGE=noms-app:smoke DB_IMAGE=noms-db:smoke bash scripts/smoke-production-compose.sh
```

The script creates temporary database and Garage volumes, runs database preparation twice, and verifies a recipe and seeded vocabulary after recreating the containers. It exercises signed S3 operations and the read-only media route through Caddy with a local test CA. Credentials are disposable and no host ports are published. External OAuth, public certificate issuance and off-VM backups require a staging rehearsal. See `compose.env.example` for deployment inputs.
