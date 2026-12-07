terraform {
  required_version = ">= 1.5, < 2.0"
  backend "gcs" {}
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }
}
variable "project" { type = string }
variable "region" { type = string }
variable "zone" { type = string }
provider "google" {
  project = var.project
  region  = var.region
  zone    = var.zone
}
resource "google_compute_network" "staging" {
  name                    = "noms-staging"
  auto_create_subnetworks = false
}
resource "google_compute_subnetwork" "vm" {
  name          = "noms-staging"
  network       = google_compute_network.staging.id
  ip_cidr_range = "10.42.0.0/24"
}
resource "google_service_account" "vm" {
  account_id   = "noms-staging-vm"
  display_name = "Noms staging VM"
}
resource "google_compute_firewall" "ingress" {
  for_each = {
    web = { ranges = ["0.0.0.0/0"], ports = ["80", "443"] }
    iap = { ranges = ["35.235.240.0/20"], ports = ["22"] }
  }
  name                    = "noms-staging-${each.key}"
  network                 = google_compute_network.staging.id
  source_ranges           = each.value.ranges
  target_service_accounts = [google_service_account.vm.email]
  allow {
    protocol = "tcp"
    ports    = each.value.ports
  }
}
resource "google_compute_address" "web" { name = "noms-staging" }
resource "google_compute_disk" "db" {
  name = "noms-staging-db"
  type = "pd-balanced"
  size = 30
  lifecycle { prevent_destroy = true }
}
resource "google_compute_instance" "vm" {
  name         = "noms-staging"
  machine_type = "e2-medium"
  boot_disk {
    initialize_params {
      image = "ubuntu-os-cloud/ubuntu-2404-lts-amd64"
      size  = 30
    }
  }
  attached_disk {
    source      = google_compute_disk.db.id
    device_name = "noms-data"
  }
  network_interface {
    subnetwork = google_compute_subnetwork.vm.id
    access_config { nat_ip = google_compute_address.web.address }
  }
  metadata = { enable-oslogin = "TRUE", block-project-ssh-keys = "TRUE" }
  service_account {
    email  = google_service_account.vm.email
    scopes = ["cloud-platform"]
  }
  shielded_instance_config {
    enable_secure_boot          = true
    enable_vtpm                 = true
    enable_integrity_monitoring = true
  }
}
resource "google_artifact_registry_repository" "images" {
  location      = var.region
  repository_id = "noms"
  format        = "DOCKER"
}
resource "google_artifact_registry_repository_iam_member" "pull" {
  location   = var.region
  repository = google_artifact_registry_repository.images.name
  role       = "roles/artifactregistry.reader"
  member     = "serviceAccount:${google_service_account.vm.email}"
}
resource "google_storage_bucket" "backups" {
  name                        = "${var.project}-pgbackups"
  location                    = var.region
  uniform_bucket_level_access = true
  public_access_prevention    = "enforced"
  lifecycle { prevent_destroy = true }
}
resource "google_secret_manager_secret" "config" {
  for_each  = toset(["app-env", "garage-env", "migration-env", "owner-password"])
  secret_id = "noms-${each.key}"
  replication {
    auto {}
  }
}
resource "google_secret_manager_secret_iam_member" "read" {
  for_each  = google_secret_manager_secret.config
  secret_id = each.value.id
  role      = "roles/secretmanager.secretAccessor"
  member    = "serviceAccount:${google_service_account.vm.email}"
}
output "public_ip" { value = google_compute_address.web.address }
