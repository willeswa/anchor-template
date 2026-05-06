# Anchor — Code Conventions

The conventions every file in the Anchor codebase follows. Captured early because AI-assisted coding works dramatically better when patterns are consistent. Also: this scaffolding will eventually be open-sourced as part of EPIC's marketing — the conventions become a public artifact, so they need to be defensible on their merits.

_Last revised: 2026-05-06._
_Status: committed; applied from project initialization onward._

---

## North star

Three principles every convention serves:

1. **Predictable.** A file's location, name, and shape can be inferred from its purpose. AI tools (and humans) can navigate the codebase without grep.
2. **Boring on purpose.** We pick the most-common, best-supported tools in their category, not the cleverest. No NIH.
3. **DX-painless.** Setup, lint, format, build, test, deploy — none of these should ever be the thing that slows down a Saturday afternoon.

When in doubt, optimize for the second-engineer-on-the-project. They should be productive within 30 minutes of `git clone`.

---

## File and directory naming

All files and directories use **kebab-case**, lowercase, no exceptions outside config files mandated by tools.

```
✓ today-view.tsx
✓ conversation-detail.tsx
✓ extract-commitment.ts
✓ gmail-webhook.ts

✗ TodayView.tsx
✗ todayView.tsx
✗ today_view.tsx
✗ Today-view.tsx
```

Exceptions (mandated by tooling):
- `package.json`, `tsconfig.json`, `biome.json`, `turbo.json`, `pnpm-workspace.yaml`, `Dockerfile`, `README.md`
- `.github/workflows/ci.yml` (lowercase but YAML uses dots)
- Any file the framework requires to be named a specific way (e.g., `next.config.ts` if we ever change framework)

## Code naming

Inside files, identifiers follow JS/TS conventions:

- **Components** — `PascalCase` for the export, file name in kebab-case. `today-view.tsx` exports `TodayView`.
- **Functions, variables, methods** — `camelCase`. `extractCommitments`, `currentUser`, `markAsRead`.
- **Types and interfaces** — `PascalCase`. `Conversation`, `LeadIntent`, `MergeSuggestion`.
- **Constants (true constants, module-level, immutable)** — `SCREAMING_SNAKE_CASE`. `MAX_CONVERSATIONS_PER_PAGE`, `DEFAULT_TONE_PREFERENCE`.
- **Enums and string-literal unions** — prefer string-literal unions over enums; values lowercase: `'new' | 'engaged' | 'proposal' | 'won' | 'lost'`.
- **Database tables and columns** — `snake_case`. Tables singular: `person`, `conversation`, `commitment` (not `people` / `conversations`). Columns: `last_contact_at`, `external_id`.
- **API routes** — kebab-case in URLs: `/api/conversations/:id/draft`, `/auth/google/callback`.
- **CSS classes** — kebab-case (Tailwind handles this implicitly; if we write custom classes, kebab-case).

## TypeScript

Strict everything. The `tsconfig.json` baseline:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": true,
    "moduleResolution": "bundler",
    "module": "esnext",
    "target": "es2022",
    "esModuleInterop": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "verbatimModuleSyntax": true
  }
}
```

Conventions:
- **No `any`.** Use `unknown` and narrow. If something genuinely can't be typed, leave a `// TODO: type this` comment.
- **No default exports for components or functions.** Always named exports. (Default exports break renames and confuse AI tools.)
- **Path alias `@/`** for the src root of each app. `import { db } from '@/lib/db'`. Configured in `tsconfig.json` and bundler config.
- **One concept per file.** Don't co-locate `Person` and `Conversation` types in the same file. Keep files focused.
- **Re-export from index files sparingly.** Prefer direct imports over barrel re-exports — barrels hurt tree-shaking and confuse tooling.

## Imports

Order, separated by blank lines:

1. Node built-ins (`node:fs`, `node:path`)
2. External packages (`react`, `hono`, `drizzle-orm`)
3. Workspace packages (`@anchor/db`, `@anchor/shared-types`)
4. Path-aliased internal (`@/lib/llm`, `@/components/ui`)
5. Relative (`./helpers`, `../types`)

Biome's import organizer enforces this automatically.

## Linting + formatting

**Biome** is the only tool. It replaces ESLint, Prettier, and import-sort. One config file, one command, fast (Rust).

Standard config in `biome.json`:

```json
{
  "$schema": "https://biomejs.dev/schemas/2.0.0/schema.json",
  "formatter": {
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100,
    "lineEnding": "lf"
  },
  "javascript": {
    "formatter": {
      "quoteStyle": "double",
      "semicolons": "always",
      "trailingCommas": "all",
      "arrowParentheses": "always"
    }
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "complexity": { "noBannedTypes": "error" },
      "style": { "useImportType": "error", "useNamingConvention": "off" },
      "suspicious": { "noExplicitAny": "error" }
    }
  },
  "organizeImports": { "enabled": true },
  "files": { "ignoreUnknown": true }
}
```

The pre-commit hook runs `biome check --apply` automatically.

## Testing

- **Vitest** for unit and integration tests. Files: `*.test.ts` or `*.spec.ts` co-located with source. Replaces Jest.
- **Playwright** for end-to-end tests. Lives in `tests/e2e/` at repo root.
- **Coverage target:** no enforced threshold in v1 — pragmatic coverage of business logic. The expensive integration tests are the ones that matter (DB queries, LLM call shapes, OAuth flows).
- **Test data:** factories in `tests/factories/` produce typed mock objects. No copy-pasting fixtures.
- **No mocks for our own code.** Mock external boundaries only (Vertex AI, Gmail API, Mailgun). Internal modules tested through their public API with real data.

## State management (frontend)

Two stores, two purposes:

**Zustand** — client-only state. UI state, modal open/close, focus index, transient form state, optimistic updates. Lives in `clients/web/src/stores/*.ts`. One store per concern; don't over-aggregate.

```ts
// clients/web/src/stores/inbox-store.ts
export const useInboxStore = create<InboxState>((set) => ({
  filter: { channel: 'all', status: 'all' },
  setFilter: (filter) => set({ filter }),
  focusedId: null,
  setFocused: (id) => set({ focusedId: id }),
}));
```

**TanStack Query** (React Query) — server state. Anything that comes from the API. Caching, refetching, optimistic mutations, stale-while-revalidate. Lives in `clients/web/src/queries/*.ts`.

```ts
// clients/web/src/queries/conversations.ts
export const conversationKeys = {
  all: ['conversations'] as const,
  list: () => [...conversationKeys.all, 'list'] as const,
  detail: (id: string) => [...conversationKeys.all, 'detail', id] as const,
};

export function useConversation(id: string) {
  return useQuery({
    queryKey: conversationKeys.detail(id),
    queryFn: () => api.getConversation(id),
  });
}
```

**Don't use Zustand for server data.** Don't use React Query for client UI state. They have different lifecycles and conflating them creates bugs.

## Backend conventions (Hono)

```ts
// functions/api/src/routes/conversations.ts
import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { z } from 'zod';
import { listConversations, getConversation } from '@/modules/conversations';
import { requireAuth } from '@/middleware/auth';

export const conversationsRoutes = new Hono()
  .use('*', requireAuth)
  .get('/', async (c) => {
    const userId = c.get('userId');
    const conversations = await listConversations(userId);
    return c.json({ conversations });
  })
  .get('/:id', zValidator('param', z.object({ id: z.string().uuid() })), async (c) => {
    const userId = c.get('userId');
    const { id } = c.req.valid('param');
    const conversation = await getConversation(userId, id);
    if (!conversation) return c.json({ error: 'not found' }, 404);
    return c.json({ conversation });
  });
```

Conventions:
- **Routes are thin.** Validation + auth + dispatch to a module function. No business logic in route handlers.
- **All input validated with Zod.** No "trust the client." Even for internal endpoints.
- **All output typed.** Don't return arbitrary objects; build response shapes consciously.
- **Module functions are pure-ish.** Take inputs, return outputs, throw typed errors. Side effects (DB writes, external calls) wrapped in named functions.
- **Errors as values where possible.** Return `Result<T, E>` for expected error paths; throw for unexpected. (Consider `neverthrow` for v1.5+.)

## Database access

**Drizzle ORM** with PostgreSQL. Schema definitions in `packages/db/src/schema/*.ts`, one file per logical group of tables.

```ts
// packages/db/src/schema/conversations.ts
import { pgTable, text, timestamp, integer, uuid } from 'drizzle-orm/pg-core';

export const conversation = pgTable('conversation', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull().references(() => appUser.id),
  personId: uuid('person_id').notNull().references(() => person.id),
  channel: text('channel').notNull(),
  status: text('status', { enum: ['new', 'engaged', 'proposal', 'won', 'lost', 'snoozed'] })
    .notNull()
    .default('new'),
  // ...
});

export type Conversation = typeof conversation.$inferSelect;
export type NewConversation = typeof conversation.$inferInsert;
```

Conventions:
- **Always include `WHERE userId = ?`** on every query that touches user data. Wrap in helpers if needed; the type system can't enforce this for us yet.
- **Migrations are forward-only.** We don't write `down` migrations. If a migration is wrong, write a new forward-only correction migration.
- **Type the queries.** Drizzle infers query result types; don't widen them with `as any`.
- **Use transactions for multi-step writes.** Especially merge-person, archive-with-cascade, send-and-record-message.

## Logging

**pino** for backend logs, structured JSON.

```ts
import { logger } from '@/lib/logger';

logger.info({ userId, conversationId, action: 'draft.generate' }, 'Generated draft');
logger.error({ err, userId }, 'Gmail token refresh failed');
```

Conventions:
- **Always include `userId` and a trace ID** in log context.
- **Log at the right level:** `info` for important state changes, `warn` for recoverable errors, `error` for unrecoverable, `debug` for development only (off in prod).
- **Never log secrets, tokens, full message bodies, or user PII.** Log IDs and metadata.
- **Structured JSON in prod**, pretty-printed in dev.

## API contracts

Shared types between FE and BE live in `packages/shared-types/`. Generated from Zod schemas where possible:

```ts
// packages/shared-types/src/conversation.ts
import { z } from 'zod';

export const ConversationSchema = z.object({
  id: z.string().uuid(),
  channel: z.enum(['email', 'whatsapp', 'x', 'linkedin', 'sms']),
  status: z.enum(['new', 'engaged', 'proposal', 'won', 'lost', 'snoozed']),
  // ...
});

export type Conversation = z.infer<typeof ConversationSchema>;
```

Both FE and BE import from the same package, parse with `ConversationSchema.parse()` at trust boundaries. The schema is the source of truth.

## Git, commits, branches

- **Conventional Commits** for messages: `feat(conversations): add status cycling`, `fix(auth): handle expired refresh token`, `chore(deps): bump drizzle to 0.30`.
- **Branches:** `feat/...`, `fix/...`, `chore/...`, `refactor/...`. No personal branches in main; all changes go through PR.
- **Squash-merge** on PR close. Keeps `main` history linear and readable.
- **Deploy from main only.** No `develop` branch in v1; introduce only when we have a staging environment.
- **Pre-commit hook** runs `biome check --apply` and `pnpm typecheck`. Hard fail on errors.

## Documentation

- **README in every package.** What it does, how to run it, what it depends on.
- **JSDoc on public functions** of any module that other modules depend on.
- **No README in directories that aren't packages.** Use `docs/` for cross-cutting concerns.
- **ADRs** (Architecture Decision Records) live in `docs/decisions/` per the existing pattern. Anything bigger than one Slack thread gets logged.

## Environment configuration

- **`.env.example`** in repo root, lists every env var with comments. Never commit `.env`.
- **`.env.local`** for local development overrides (gitignored).
- **Environment variables are loaded once at process start**, validated with Zod, exposed as a typed `env` object. No `process.env.X` scattered through code.

```ts
// functions/api/src/lib/env.ts
import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  VERTEX_AI_PROJECT: z.string(),
  GOOGLE_CLIENT_ID: z.string(),
  // ...
});

export const env = envSchema.parse(process.env);
```

## Don'ts (the explicit list)

- No `any` in new code.
- No `console.log` in committed code (use `logger`).
- No commented-out code (delete it; git remembers).
- No magic numbers — extract to named constants.
- No deeply nested conditionals (>3 levels) — extract to functions.
- No files >300 lines without good reason — split.
- No mixing tabs and spaces (Biome enforces).
- No CommonJS `require` in new code; ESM only.
- No legacy patterns just because they work elsewhere.

## When to break a convention

When the convention is wrong for a specific case, break it — and **add a comment explaining why** so the next engineer (or AI) doesn't "fix" it back.

```ts
// biome-ignore lint/style/useImportType: dynamic import for circular dep
const { db } = await import('./db');
```

The comment buys you the right to deviate. Without it, your deviation is technical debt.

## Update history

- **2026-05-06.** First version. Locked in for v1 build. Will be revised when we hit a real friction point with any specific convention.
