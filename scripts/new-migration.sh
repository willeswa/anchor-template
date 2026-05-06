#!/usr/bin/env bash
# Generate a new Drizzle migration from schema changes.
#
# Usage: ./scripts/new-migration.sh "add commitments table"
set -euo pipefail

NAME="${1:-}"
if [ -z "$NAME" ]; then
  echo "Usage: $0 <migration name>"
  exit 1
fi

cd "$(dirname "$0")/.."
pnpm --filter @anchor/db exec drizzle-kit generate --name "$NAME"
echo "Migration created in packages/db/migrations/."
