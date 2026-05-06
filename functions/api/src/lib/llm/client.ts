/**
 * Thin LLM client. Wraps Vertex AI Gemini.
 *
 * Provider abstraction lives here so we can swap to Claude / Llama later
 * without touching modules that consume it.
 */

import { env } from "@/env";

export interface LlmCallOptions {
  prompt: string;
  model?: string;
  maxTokens?: number;
  temperature?: number;
}

export interface LlmResponse {
  text: string;
  inputTokens: number;
  outputTokens: number;
  model: string;
}

export async function callLlm(_opts: LlmCallOptions): Promise<LlmResponse> {
  // TODO: implement Vertex AI client. Default model: env.VERTEX_AI_MODEL_DEFAULT.
  throw new Error("LLM client not implemented");
}

export const defaultModel = env.VERTEX_AI_MODEL_DEFAULT;
export const polishModel = env.VERTEX_AI_MODEL_POLISH;
