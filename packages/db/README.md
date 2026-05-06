# @anchor/db

Drizzle ORM schema + client. Imported by `functions/api` and (for types only) by `clients/web`.

## Conventions

- One file per logical group of tables in `src/schema/`. Tables singular (`person`, `conversation`).
- Columns: `snake_case` in the DB, `camelCase` in TypeScript.
- Every user-scoped table has a `userId` column with a FK to `app_user.id`.
- Migrations are forward-only — no `down` migrations.

## Commands

```bash
pnpm db:generate   # Diff schema against current migrations and emit SQL
pnpm db:migrate    # Apply pending migrations to $DATABASE_URL
pnpm db:studio     # Drizzle Studio (browser-based DB explorer)
```

The migration files live in `migrations/` and are committed.
