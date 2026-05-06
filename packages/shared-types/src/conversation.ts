import { z } from "zod";

export const channelSchema = z.enum(["email", "whatsapp", "x", "linkedin", "sms"]);
export type Channel = z.infer<typeof channelSchema>;

export const conversationStatusSchema = z.enum([
  "new",
  "engaged",
  "proposal",
  "won",
  "lost",
  "snoozed",
]);
export type ConversationStatus = z.infer<typeof conversationStatusSchema>;

export const conversationSchema = z.object({
  id: z.string().uuid(),
  personId: z.string().uuid(),
  channel: channelSchema,
  status: conversationStatusSchema,
  summary: z.string().nullable(),
  lastMessageAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type Conversation = z.infer<typeof conversationSchema>;
