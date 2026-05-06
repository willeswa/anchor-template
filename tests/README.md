# tests/

Cross-cutting tests. Per-package unit tests live next to their source code (`foo.ts` + `foo.test.ts`); only end-to-end and shared fixtures live here.

```
tests/
├── e2e/                Playwright tests against a running app
│   ├── smoke.spec.ts
│   └── playwright.config.ts
└── factories/          Typed mock-data factories used by unit and integration tests
    ├── person.ts
    └── conversation.ts
```

## Running e2e

```bash
# In one terminal
pnpm dev

# In another
pnpm test:e2e
```
