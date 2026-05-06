import { z } from "zod";

export const draftSchema = z.object({
  id: z.string().uuid(),
  conversationId: z.string().uuid(),
  body: z.string(),
  generatedByModel: z.string(),
  createdAt: z.string().datetime(),
});

export type Draft = z.infer<typeof draftSchema>;
