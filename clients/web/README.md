# @anchor/web

The React SPA. Vite + TypeScript + Tailwind + shadcn/ui-ready + Zustand + TanStack Query + TanStack Router.

## Layout

```
src/
├── main.tsx                # Bootstraps React, providers, router
├── route-tree.ts           # Route tree (manual; swap for file-based when it pays for itself)
├── routes/                 # Route components — thin, dispatch to features
├── features/               # Feature folders (conversations/, people/, inbox/, ...)
├── components/
│   ├── ui/                 # Generic primitives (button, input, ...)
│   ├── layout/             # Sidebar, topbar, modal-root
│   └── icons/              # Channel icons, brand mark
├── stores/                 # Zustand — client-only UI state
├── queries/                # TanStack Query hooks — server state
├── lib/                    # api.ts, format.ts, keyboard.ts
├── styles/                 # globals.css (Tailwind base + tokens)
└── types/                  # Frontend-only types
```

## Conventions

- **Routes are thin.** They import a feature component and wire data — business logic lives in `features/`.
- **`features/` over `components/`** for domain-specific UI. `components/` is for generic primitives only.
- **Stores never import from features.** Features import from stores.
- **All API calls go through `lib/api.ts`.** No `fetch()` in components.
- **Zustand for client state, TanStack Query for server state.** Don't conflate.

## Run

```bash
pnpm --filter @anchor/web dev
# or, from the repo root:
pnpm dev
```

Vite serves on `:5173` and proxies `/api` and `/auth` to the API on `:8080`.
