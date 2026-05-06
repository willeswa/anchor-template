#!/usr/bin/env bash
# Boot the local dev stack: Postgres (Docker) + API (Hono) + Web (Vite).
#
# Usage: ./scripts/dev.sh
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is required for local Postgres. Install Docker Desktop or Colima first."
  exit 1
fi

CONTAINER=anchor-postgres
if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
  if docker ps -a --format '{{.Names}}' | grep -q "^${CONTAINER}$"; then
    docker start "$CONTAINER" >/dev/null
  else
    echo "Starting Postgres in Docker..."
    docker run -d \
      --name "$CONTAINER" \
      -e POSTGRES_USER=anchor \
      -e POSTGRES_PASSWORD=anchor \
      -e POSTGRES_DB=anchor \
      -p 5432:5432 \
      postgres:16-alpine >/dev/null
  fi
fi

echo "Waiting for Postgres..."
until docker exec "$CONTAINER" pg_isready -U anchor >/dev/null 2>&1; do
  sleep 0.5
done

if [ ! -f .env.local ]; then
  cp .env.example .env.local
  echo "Created .env.local from .env.example — review it before continuing."
fi

echo "Starting api + web via Turbo..."
exec pnpm exec turbo run dev --parallel
