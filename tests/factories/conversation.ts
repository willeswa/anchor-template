import type { Conversation } from "@anchor/shared-types";

export function makeConversation(overrides: Partial<Conversation> = {}): Conversation {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    personId: crypto.randomUUID(),
    channel: "email",
    status: "new",
    summary: null,
    lastMessageAt: now,
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}
