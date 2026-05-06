#!/usr/bin/env bash
# First-time GCP project setup. Idempotent.
#
# Usage: PROJECT_ID=anchor-prod ./bootstrap.sh
set -euo pipefail

: "${PROJECT_ID:?PROJECT_ID is required}"

echo "Setting active project to $PROJECT_ID..."
gcloud config set project "$PROJECT_ID"

echo "Enabling APIs..."
"$(dirname "$0")/enable-apis.sh"

echo "Creating Terraform state bucket..."
BUCKET="${PROJECT_ID}-tfstate"
if ! gcloud storage buckets describe "gs://$BUCKET" >/dev/null 2>&1; then
  gcloud storage buckets create "gs://$BUCKET" \
    --location=europe-west1 \
    --uniform-bucket-level-access \
    --public-access-prevention
  gcloud storage buckets update "gs://$BUCKET" --versioning
fi

echo "Bootstrap complete. Set backend bucket to: $BUCKET"
