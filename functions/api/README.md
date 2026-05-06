# @anchor/api

The Hono service. Handles REST routes, OAuth callbacks, webhook receivers, and cron HTTP endpoints. Deploys as a single container to Cloud Run.

## Layout

```
src/
├── server.ts           # Hono app entry — middleware + route mounting + listen
├── env.ts              # Zod-validated process.env → typed env object
├── routes/             # HTTP routing — thin: validate, auth, dispatch
│   ├── auth/           # /auth/google, /auth/microsoft, /auth/disconnect
│   ├── webhooks/       # /webhooks/gmail, /webhooks/outlook, /webhooks/mailgun
│   └── cron/           # /cron/daily-digest, /cron/refresh-watches, /cron/expire-snoozes
├── middleware/         # auth, cron-auth, webhook-auth, logger, error-handler
├── modules/            # Business logic by domain — each has a public index.ts
│   ├── conversations/
│   ├── people/
│   ├── drafts/
│   ├── ai-summarize/
│   ├── channels/{gmail,outlook,mailgun}
│   ├── auth/
│   └── digest/
└── lib/                # Cross-cutting infra — db, logger, llm, kms
    └── llm/
        ├── client.ts
        ├── cost-meter.ts
        └── prompts/
```

## Conventions

- **Routes are thin.** Validate with Zod, dispatch to a module function, return a typed response.
- **Modules are pure-ish.** Take inputs, return outputs. No HTTP awareness.
- **Modules call modules through their public `index.ts`** — never reach into another module's internals.
- **Always include `userId` in DB queries** that touch user data.
- **Errors as values for expected paths**, throw for unexpected. See `@anchor/utils/result`.

## Run locally

```bash
pnpm --filter @anchor/api dev
# or, from the repo root:
pnpm dev
```

The server boots on `$API_PORT` (default 8080) and exposes:

- `GET /health` — readiness probe.
- Everything else — to be added.

## Deploy

Deployed via Terraform → Cloud Run. See [`infra/`](../../infra/). The Dockerfile is multi-stage and produces an image around 200 MB; cold start under 1s on `min-instances: 0`.
