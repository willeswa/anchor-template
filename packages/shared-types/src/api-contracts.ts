import { z } from "zod";
import { conversationSchema } from "./conversation.js";

export const errorResponseSchema = z.object({
  error: z.string(),
  details: z.unknown().optional(),
});
export type ErrorResponse = z.infer<typeof errorResponseSchema>;

export const listConversationsResponseSchema = z.object({
  conversations: z.array(conversationSchema),
});
export type ListConversationsResponse = z.infer<typeof listConversationsResponseSchema>;

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  uptime: z.number(),
  version: z.string(),
});
export type HealthResponse = z.infer<typeof healthResponseSchema>;
