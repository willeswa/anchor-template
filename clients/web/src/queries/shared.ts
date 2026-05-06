/**
 * Shared TanStack Query keys + base configuration.
 * Per-domain query files (conversations.ts, people.ts, ...) reference keys from here
 * so invalidations are predictable.
 */

export const queryKeys = {
  conversations: {
    all: () => ["conversations"] as const,
    list: (filter?: { status?: string }) => ["conversations", "list", filter ?? {}] as const,
    detail: (id: string) => ["conversations", "detail", id] as const,
  },
  people: {
    all: () => ["people"] as const,
    detail: (id: string) => ["people", "detail", id] as const,
  },
  settings: {
    me: () => ["settings", "me"] as const,
  },
} as const;
