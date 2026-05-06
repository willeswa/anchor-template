# Contributing to Anchor

Thanks for considering a contribution. Whether you're using this as a template for your own project or contributing back to the Anchor scaffold itself, this doc covers what you need.

## Setup

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Pre-commit hooks are installed via [Lefthook](https://github.com/evilmartians/lefthook) — they run Biome and `tsc` on staged files. They install automatically on `pnpm install` (via the `prepare` script).

## Workflow

1. **Branch.** Branch off `main`. Naming: `feat/...`, `fix/...`, `chore/...`, `refactor/...`, `docs/...`.
2. **Code.** Follow the conventions in [`docs/conventions.md`](docs/conventions.md).
3. **Verify.** `pnpm lint && pnpm typecheck && pnpm test` must pass.
4. **Commit.** [Conventional Commits](https://www.conventionalcommits.org/). Examples:
   - `feat(conversations): add status cycling`
   - `fix(auth): handle expired refresh token`
   - `chore(deps): bump drizzle to 0.36`
5. **PR.** Open against `main`. Squash-merge.

## What to avoid

The conventions doc has the full list. Highlights:

- No `any` in new code (use `unknown` and narrow).
- No `console.log` in committed code (use the logger).
- No default exports for components or functions.
- No commented-out code (delete; git remembers).
- No files >300 lines without a good reason.
- No CommonJS `require` — ESM only.

## Updating the structure

If you add a new top-level directory, new workspace package, or restructure a module:

1. Update [`docs/project-structure.md`](docs/project-structure.md) in the same PR.
2. If the change is strategic (new framework, new infra primitive), add a decision log entry under `docs/decisions/` using `docs/decisions/_template.md`.

The structure doc is the source of truth. If reality and the doc disagree, the doc is wrong — fix it in the same PR as the code change.

## Questions

Open a GitHub Discussion or issue. For private/security questions, see [SECURITY.md](SECURITY.md) (if added).
