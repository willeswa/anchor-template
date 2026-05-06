# Anchor

A monorepo scaffold for shipping AI-assisted SaaS on GCP.

Originally built as the foundation for [Anchor](https://*.app) — a relationship CRM for solo founders — this template captures the choices that work for a small team building serious software fast: predictable structure, boring tools, AI-friendly conventions.

> Fork it. Rename it. Build something useful.

---

## What you get

- **Monorepo** — pnpm workspaces + Turborepo. Frontend, backend, shared packages, infra in one repo.
- **Frontend** — Vite + React 18 + TypeScript + Tailwind + shadcn/ui-ready + Zustand + TanStack Query + TanStack Router.
- **Backend** — Hono on Node 22, Drizzle ORM, Zod, pino. Deploys as a single container to Cloud Run.
- **Database** — Postgres via Drizzle. Schema lives in a shared package so both client and server can use it.
- **Tooling** — Biome (lint + format + import order, one config), Vitest (unit), Playwright (e2e), TypeScript strict everywhere.
- **Infra** — Terraform skeleton for Cloud Run, Cloud SQL, Pub/Sub, Scheduler, KMS, Secret Manager.
- **CI** — GitHub Actions for lint + typecheck + test on every PR.
- **Conventions** — kebab-case files, named exports, no `any`, route-thin/module-fat backend.

The repo is opinionated on purpose. The conventions are documented in [`docs/conventions.md`](docs/conventions.md) and the layout in [`docs/project-structure.md`](docs/project-structure.md). When you fork, change them — but read them first.

---

## Quick start

```bash
# Clone + install
git clone https://github.com/your-org/anchor.git
cd anchor
pnpm install

# Configure local env
cp .env.example .env.local
# Edit .env.local — at minimum set DATABASE_URL

# Boot the local stack (Postgres + API + Web)
pnpm dev
```

That gives you:

- Web at http://localhost:5173
- API at http://localhost:8080
- Postgres at localhost:5432 (via Docker — see `scripts/dev.sh`)

To run the database migrations:

```bash
pnpm db:generate   # generate migrations from schema changes
pnpm db:migrate    # apply migrations
```

---

## Layout

```
anchor/
├── clients/web/          React SPA (Vite)
├── functions/api/        Hono service (Cloud Run)
├── packages/
│   ├── db/               Drizzle schema + client (shared)
│   ├── shared-types/     Zod schemas + inferred types (shared)
│   ├── ui-tokens/        Brand tokens + Tailwind preset
│   └── utils/            Cross-cutting utilities
├── infra/                Terraform (modules + envs)
├── scripts/              Dev + ops scripts
├── tests/e2e/            Playwright tests
├── docs/                 Conventions + project structure
└── .github/workflows/    CI
```

See [`docs/project-structure.md`](docs/project-structure.md) for the full directory tree and conventions for what goes where.

---

## Common commands

| Command                | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `pnpm dev`             | Run web + api in parallel (with hot reload)         |
| `pnpm build`           | Build everything                                    |
| `pnpm lint`            | Biome — lint + format check                         |
| `pnpm lint:fix`        | Biome — auto-fix                                    |
| `pnpm typecheck`       | TypeScript across all workspaces                    |
| `pnpm test`            | Vitest across all workspaces                        |
| `pnpm test:e2e`        | Playwright end-to-end                               |
| `pnpm db:generate`     | Generate Drizzle migrations from schema             |
| `pnpm db:migrate`      | Apply pending migrations                            |

---

## Stack rationale

The choices are documented inline in [`docs/conventions.md`](docs/conventions.md), but the short version:

- **Hono over Express.** Better TS inference, smaller, faster, runs unchanged on Cloud Run / Lambda / Workers.
- **SPA over Next.js.** Logged-in app, no SEO need. Cleaner separation, no App Router gotchas.
- **Zustand + TanStack Query.** Different responsibilities (client UI state vs server state). Don't conflate.
- **shadcn/ui.** Source-in-repo components. AI tools work better when they can read the code.
- **Biome over ESLint+Prettier.** One tool, one config, Rust-fast.
- **Turborepo over Nx.** Lighter, less to learn, sufficient.
- **pnpm over npm/yarn.** Faster, disk-efficient, monorepo-native.
- **Drizzle over Prisma.** Type-safe SQL without a separate codegen step.
- **Postgres from day one.** No SQLite-to-Postgres migration cliff later.
- **GCP Cloud Run.** Predictable billing, one service handles HTTP + cron + webhooks.

---

## Using this as a template for a new project

1. **Fork or `gh repo create --template`.**
2. **Rename:** `find . -type f \( -name "*.json" -o -name "*.ts" -o -name "*.md" \) -not -path "*/node_modules/*" | xargs sed -i '' 's/anchor/your-name/g'` (review the diff before committing).
3. **Update workspace package names** in `packages/*/package.json` (`@anchor/*` → `@your-name/*`).
4. **Replace branding** in `packages/ui-tokens/src/tokens.css`.
5. **Wire your own GCP project** in `infra/envs/prod/`.

Open an issue or PR if something doesn't generalize cleanly — that's a template bug.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Quick version:

- Conventional Commits.
- One PR per change. Squash-merge.
- `pnpm lint && pnpm typecheck && pnpm test` must pass.
- Update [`docs/project-structure.md`](docs/project-structure.md) if you add a top-level directory.

---

## License

[MIT](LICENSE).
