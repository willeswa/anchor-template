#!/usr/bin/env bash
# Run typecheck across all workspaces in parallel.
set -euo pipefail
cd "$(dirname "$0")/.."
exec pnpm exec turbo run typecheck
