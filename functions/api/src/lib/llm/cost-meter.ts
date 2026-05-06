/**
 * Per-call token + cost tracker. Logs structured cost events that can later be
 * aggregated per user / per feature in the warehouse.
 */

import { logger } from "@/lib/logger";

const PRICING_PER_M_TOKENS: Record<string, { input: number; output: number }> = {
  "gemini-2.5-flash": { input: 0.075, output: 0.3 },
  "gemini-2.5-pro": { input: 1.25, output: 5.0 },
};

export function recordCost(args: {
  userId: string;
  feature: string;
  model: string;
  inputTokens: number;
  outputTokens: number;
}) {
  const pricing = PRICING_PER_M_TOKENS[args.model];
  const costUsd = pricing
    ? (args.inputTokens * pricing.input + args.outputTokens * pricing.output) / 1_000_000
    : 0;

  logger.info({ ...args, costUsd, type: "llm_cost" }, "llm.cost");
  return costUsd;
}
