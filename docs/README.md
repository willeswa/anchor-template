# Anchor — Docs

The handful of documents every contributor should read before touching code.

| Document                                       | What it's for                                                          |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| [`conventions.md`](conventions.md)             | Naming, TypeScript settings, lint, state management, DB, API patterns  |
| [`project-structure.md`](project-structure.md) | Top-level layout, what goes where, how to extend                       |
| [`decisions/`](decisions/)                     | Decision log — one file per non-trivial choice (ADR-style)             |

## When something here is wrong

These docs are the source of truth for how the codebase is organized. If the code disagrees with the docs, **the docs are wrong** — fix them in the same PR as the code change. Don't let drift accumulate.

## Adding a decision

Copy `decisions/_template.md` to `decisions/YYYY-MM-DD-short-slug.md` and fill it in. A decision worth logging is anything bigger than a single Slack thread: framework choice, infra primitive, data-model change, security model.
