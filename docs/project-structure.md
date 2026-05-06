# Anchor — Project Structure

The full directory layout for the Anchor codebase. Designed so that anyone (or any AI) opening the repo can predict where any file lives.

_Last revised: 2026-05-06._
_Status: committed; this is what we initialize on Saturday._

---

## Top-level layout

```
anchor/
├── clients/                # Anything that runs in a browser (or eventually mobile)
├── functions/              # Anything that runs on a server
├── packages/               # Shared code used by both clients and functions
├── infra/                  # Terraform — every cloud resource
├── scripts/                # Local dev + ops scripts
├── tests/                  # Cross-cutting tests (e2e); per-package tests live with their code
├── docs/                   # (Already exists in EPIC repo) — product + architecture docs
├── .github/                # CI/CD
├── biome.json              # Single config: lint + format + import order
├── turbo.json              # Build orchestration
├── pnpm-workspace.yaml     # Workspace definition
├── package.json            # Root with shared dev deps + scripts
├── tsconfig.base.json      # Base TS config inherited by all workspaces
├── README.md
└── .env.example
```

The four top-level conceptual buckets: things-that-run-in-browsers, things-that-run-on-servers, things-shared-by-both, infrastructure. Anything that doesn't fit those four is a tooling concern (scripts, tests, docs) at root.

---

## `clients/` — frontend apps

```
clients/
└── web/                                # The Anchor web SPA
    ├── src/
    │   ├── main.tsx                    # Entry: bootstraps React, providers
    │   ├── app.tsx                     # Top-level layout + router
    │   ├── routes/                     # File-routed (TanStack Router) or explicit
    │   │   ├── today.tsx
    │   │   ├── inbox.tsx
    │   │   ├── conversation.$id.tsx
    │   │   ├── people.tsx
    │   │   ├── settings/
    │   │   │   ├── index.tsx
    │   │   │   ├── connections.tsx
    │   │   │   └── tone.tsx
    │   │   └── onboard/
    │   │       ├── welcome.tsx
    │   │       ├── connect.tsx
    │   │       ├── tone.tsx
    │   │       ├── import.tsx
    │   │       └── done.tsx
    │   ├── features/                   # Feature folders with internal modules
    │   │   ├── conversations/
    │   │   │   ├── conversation-card.tsx
    │   │   │   ├── conversation-detail.tsx
    │   │   │   ├── ai-draft.tsx
    │   │   │   ├── thread.tsx
    │   │   │   └── status-pill.tsx
    │   │   ├── people/
    │   │   │   ├── person-card.tsx
    │   │   │   ├── edit-person-modal.tsx
    │   │   │   └── merge-suggestion-banner.tsx
    │   │   ├── inbox/
    │   │   ├── today/
    │   │   ├── onboarding/
    │   │   └── settings/
    │   ├── components/                 # Generic UI primitives + shadcn/ui
    │   │   ├── ui/                     # shadcn-style components (button, input, etc.)
    │   │   ├── layout/                 # Sidebar, topbar, modal-root, toast
    │   │   └── icons/                  # Channel icons, brand mark
    │   ├── stores/                     # Zustand stores (client-only state)
    │   │   ├── inbox-store.ts
    │   │   ├── ui-store.ts
    │   │   └── onboarding-store.ts
    │   ├── queries/                    # TanStack Query hooks (server state)
    │   │   ├── conversations.ts
    │   │   ├── people.ts
    │   │   ├── settings.ts
    │   │   └── shared.ts               # query keys + base config
    │   ├── lib/                        # Utilities
    │   │   ├── api.ts                  # Typed API client
    │   │   ├── time.ts                 # timeAgo, formatDate
    │   │   ├── keyboard.ts             # global shortcut handler
    │   │   └── format.ts
    │   ├── styles/
    │   │   ├── globals.css             # Tailwind base + custom resets
    │   │   └── tokens.css              # Imported from packages/ui-tokens
    │   └── types/                      # Frontend-only types (UI state, etc.)
    ├── public/                         # Static assets served as-is
    ├── tests/                          # Component + hook tests (Vitest)
    │   └── ...
    ├── index.html
    ├── vite.config.ts
    ├── tailwind.config.ts
    ├── tsconfig.json
    └── package.json
```

Conventions:
- **Routes are thin** — each route file imports a feature component and wires data. Business logic lives in `features/`.
- **`features/` over `components/`** for anything domain-specific. `components/` is for generic primitives only.
- **One feature folder per product feature.** Keep them small and self-contained; if a feature folder grows beyond 8–10 files, decompose into sub-folders.
- **Stores never import from features.** Features import from stores.
- **All API calls go through `lib/api.ts`** which wraps fetch + auth + error handling. No fetch calls in components.

---

## `functions/` — backend services

```
functions/
└── api/                                # Main Hono service running on Cloud Run
    ├── src/
    │   ├── server.ts                   # Hono app entry, middleware setup, listen
    │   ├── env.ts                      # Zod-validated env vars
    │   ├── routes/                     # Route handlers, thin
    │   │   ├── auth/
    │   │   │   ├── google.ts           # /auth/google/callback
    │   │   │   ├── microsoft.ts
    │   │   │   └── disconnect.ts
    │   │   ├── conversations.ts        # /api/conversations/*
    │   │   ├── people.ts               # /api/people/*
    │   │   ├── drafts.ts               # /api/drafts/* (generate, send)
    │   │   ├── webhooks/
    │   │   │   ├── gmail.ts            # /webhooks/gmail (Pub/Sub push)
    │   │   │   ├── outlook.ts
    │   │   │   └── mailgun.ts
    │   │   └── cron/
    │   │       ├── daily-digest.ts
    │   │       ├── refresh-watches.ts
    │   │       └── expire-snoozes.ts
    │   ├── middleware/
    │   │   ├── auth.ts                 # JWT cookie verification
    │   │   ├── cron-auth.ts            # OIDC token verification for Cloud Scheduler
    │   │   ├── webhook-auth.ts         # Per-provider signature/JWT checks
    │   │   ├── logger.ts               # pino integration
    │   │   └── error-handler.ts
    │   ├── modules/                    # Business logic by domain
    │   │   ├── conversations/
    │   │   │   ├── index.ts            # Public API: listConversations, getConversation
    │   │   │   ├── create-from-message.ts
    │   │   │   ├── update-status.ts
    │   │   │   └── conversation.test.ts
    │   │   ├── people/
    │   │   │   ├── index.ts
    │   │   │   ├── upsert-person.ts
    │   │   │   ├── merge-persons.ts
    │   │   │   └── match-finder.ts
    │   │   ├── drafts/
    │   │   │   ├── index.ts
    │   │   │   ├── generate-draft.ts
    │   │   │   └── send-draft.ts
    │   │   ├── ai-summarize/
    │   │   │   ├── index.ts
    │   │   │   ├── summarize-conversation.ts
    │   │   │   └── extract-commitments.ts
    │   │   ├── channels/
    │   │   │   ├── gmail/
    │   │   │   │   ├── index.ts
    │   │   │   │   ├── connect.ts
    │   │   │   │   ├── refresh-token.ts
    │   │   │   │   ├── watch.ts
    │   │   │   │   └── send-message.ts
    │   │   │   ├── outlook/
    │   │   │   └── mailgun/
    │   │   ├── auth/
    │   │   │   ├── oauth-flow.ts
    │   │   │   ├── session.ts
    │   │   │   └── kms-encrypt.ts
    │   │   └── digest/
    │   │       ├── index.ts
    │   │       └── compose-digest.ts
    │   └── lib/                        # Cross-cutting infrastructure
    │       ├── db.ts                   # Drizzle client init
    │       ├── logger.ts               # pino setup
    │       ├── llm/                    # Vertex AI client + prompt library
    │       │   ├── client.ts
    │       │   ├── prompts/
    │       │   │   ├── classify-message.ts
    │       │   │   ├── extract-lead.ts
    │       │   │   ├── draft-reply.ts
    │       │   │   ├── summarize.ts
    │       │   │   └── extract-commitment.ts
    │       │   └── cost-meter.ts       # Per-call token + cost tracking
    │       ├── kms.ts                  # Cloud KMS envelope encryption
    │       └── time.ts
    ├── tests/                          # Integration tests (Hono testing utils + real DB)
    ├── Dockerfile
    ├── tsconfig.json
    └── package.json
```

Conventions:
- **Routes = wiring; modules = logic.** Routes parse + validate + call modules + return responses. Modules know nothing about HTTP.
- **One module per domain concept.** `conversations`, `people`, `drafts`, `ai-summarize`, `channels`, `auth`, `digest`. Each exports a small public API in its `index.ts`.
- **Modules can call each other** through their `index.ts` exports — never by reaching into another module's internals or DB tables directly. This is what gives us the "extract a service later" path for free.
- **Channel adapters** (`gmail/`, `outlook/`, `mailgun/`) are sub-modules of `channels/` so they share patterns and can be swapped behind a unified interface.
- **`lib/`** is for things that aren't business logic — DB client, logger, LLM wiring, KMS. If something is reusable across modules but not domain-specific, it goes here.

When we extract a module to its own service later (e.g., Voice in v2), it becomes its own `functions/voice/` directory with the same internal structure. The migration is mostly mechanical because the module's public API is already stable.

---

## `packages/` — shared code

```
packages/
├── db/                                 # Drizzle schema + queries shared by FE + BE
│   ├── src/
│   │   ├── schema/
│   │   │   ├── app-user.ts
│   │   │   ├── channel-connection.ts
│   │   │   ├── person.ts
│   │   │   ├── conversation.ts
│   │   │   ├── message.ts
│   │   │   └── commitment.ts
│   │   ├── client.ts                   # Drizzle client factory
│   │   └── index.ts                    # Barrel export of schema
│   ├── drizzle.config.ts
│   ├── migrations/                     # Generated by drizzle-kit
│   ├── tsconfig.json
│   └── package.json
├── shared-types/                       # Runtime + type schemas shared FE ↔ BE
│   ├── src/
│   │   ├── conversation.ts             # Zod schema + inferred type
│   │   ├── person.ts
│   │   ├── draft.ts
│   │   ├── api-contracts.ts            # Request/response shapes
│   │   └── index.ts
│   ├── tsconfig.json
│   └── package.json
├── ui-tokens/                          # Brand tokens — imported by clients/web
│   ├── src/
│   │   ├── tokens.css                  # Re-export of brand/tokens.css
│   │   ├── tailwind-preset.ts          # Tailwind theme extension
│   │   └── index.ts
│   ├── tsconfig.json
│   └── package.json
└── utils/                              # Truly cross-cutting utilities
    ├── src/
    │   ├── time.ts                     # timeAgo, parseDuration
    │   ├── result.ts                   # Result<T, E> type for error handling
    │   └── index.ts
    ├── tsconfig.json
    └── package.json
```

Conventions:
- **`packages/` only for code that's used by 2+ consumers.** If only `functions/api` uses something, it lives in `functions/api/src/lib`.
- **Each package is a real workspace** with its own `package.json`, `tsconfig.json`, and version. Turborepo orchestrates builds across them.
- **No circular dependencies between packages.** Verified by Turborepo's task graph.
- **Packages are private** (`"private": true` in package.json) until we deliberately publish one. The scaffolding will eventually become a public template; individual packages stay private.

---

## `infra/` — Terraform

```
infra/
├── modules/
│   ├── cloud-run/                      # Reusable Cloud Run service module
│   ├── cloud-sql/                      # Postgres instance + database
│   ├── pubsub/                         # Topics + subscriptions
│   ├── scheduler/                      # Cron jobs
│   ├── secrets/                        # Secret Manager secrets
│   ├── kms/                            # Encryption key
│   ├── monitoring/                     # Alerts + dashboards
│   └── network/                        # VPC, connector
├── envs/
│   └── prod/
│       ├── main.tf                     # Composes the modules for prod
│       ├── variables.tf
│       ├── prod.auto.tfvars            # Non-secret config
│       └── backend.tf                  # GCS bucket for state
├── scripts/
│   ├── bootstrap.sh                    # First-time GCP project setup
│   └── enable-apis.sh
└── README.md                           # How to provision
```

Conventions:
- **Modules in `modules/`** are generic and reusable.
- **Environments in `envs/`** compose modules for a specific env. v1 has only `prod`; staging arrives in v1.5.
- **State in GCS bucket** — bucket name baked into `backend.tf`. Never local state.
- **`tfvars` files don't contain secrets.** Secrets come from Secret Manager at runtime, not from Terraform.

---

## `scripts/` — operations and dev tooling

```
scripts/
├── dev.sh                              # Boot local dev (Postgres + Hono + Vite)
├── seed.ts                             # Seed dev DB with mock data
├── deploy.sh                           # Convenience wrapper around terraform + gcloud
├── new-migration.sh                    # Generate a new Drizzle migration
└── lint-types.sh                       # Run all packages' type-checks in parallel
```

---

## `tests/` — cross-cutting tests

```
tests/
├── e2e/                                # Playwright tests against running app
│   ├── onboarding.spec.ts
│   ├── send-reply.spec.ts
│   └── playwright.config.ts
├── factories/                          # Test data factories
│   ├── person.ts
│   ├── conversation.ts
│   └── message.ts
└── README.md
```

Per-package unit tests live alongside source code (`foo.ts` + `foo.test.ts`).

---

## `.github/` — CI/CD

```
.github/
├── workflows/
│   ├── ci.yml                          # PR: lint + types + tests
│   ├── deploy.yml                      # Push to main: build + deploy
│   └── codeql.yml                      # Security scanning
├── pull_request_template.md
└── ISSUE_TEMPLATE/
```

---

## Build orchestration with Turborepo

`turbo.json` defines task pipelines and caching. Standard tasks:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "lint": { "outputs": [] },
    "typecheck": { "dependsOn": ["^build"], "outputs": [] },
    "test": { "dependsOn": ["^build"], "outputs": [] },
    "dev": { "cache": false, "persistent": true },
    "db:generate": { "outputs": ["packages/db/migrations/**"] },
    "db:migrate": { "cache": false }
  }
}
```

`pnpm-workspace.yaml`:

```yaml
packages:
  - "clients/*"
  - "functions/*"
  - "packages/*"
```

This shape means `pnpm install` at root sets up everything, and `pnpm dev` runs the appropriate dev targets across the monorepo (web at :5173, api at :8080) in parallel.

---

## How AI tools navigate this structure

The structure is designed so that prompts can include short directives that match reality:

- "Add a route for archiving a conversation" → `functions/api/src/routes/conversations.ts` + `functions/api/src/modules/conversations/archive.ts`
- "Add a UI for editing a person's notes" → `clients/web/src/features/people/edit-person-modal.tsx` + `clients/web/src/queries/people.ts`
- "Add a Drizzle migration for the new commitments table" → `packages/db/src/schema/commitment.ts` + run `pnpm db:generate`
- "Add a webhook endpoint for Outlook" → `functions/api/src/routes/webhooks/outlook.ts` + `functions/api/src/modules/channels/outlook/`

The point: a prompt + this structure should resolve to a deterministic file path. AI tools (and humans) make fewer mistakes when this is true.

---

## When this structure changes

This document is the source of truth for the layout. Any non-trivial change (new top-level directory, new package, restructured module) gets:

1. A PR that updates this doc.
2. A decision log entry in `docs/decisions/` if the change is strategic.
3. The corresponding code change in the same PR.

We don't refactor the structure mid-week without that paper trail. The scaffolding is going to be public eventually; structural changes carry weight.

---

## Update history

- **2026-05-06.** First version. Locked in for project initialization. Reflects the SPA + Hono + Turborepo decision and the conventions doc.
