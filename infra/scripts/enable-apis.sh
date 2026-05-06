#!/usr/bin/env bash
# Enable the GCP APIs Anchor needs.
set -euo pipefail

APIS=(
  run.googleapis.com
  sqladmin.googleapis.com
  cloudkms.googleapis.com
  secretmanager.googleapis.com
  pubsub.googleapis.com
  cloudscheduler.googleapis.com
  aiplatform.googleapis.com
  artifactregistry.googleapis.com
  cloudresourcemanager.googleapis.com
  iam.googleapis.com
  compute.googleapis.com
  vpcaccess.googleapis.com
  monitoring.googleapis.com
  logging.googleapis.com
)

for api in "${APIS[@]}"; do
  echo "Enabling $api..."
  gcloud services enable "$api"
done
