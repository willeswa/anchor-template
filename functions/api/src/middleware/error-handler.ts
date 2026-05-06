import type { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { ZodError } from "zod";
import { logger } from "@/lib/logger";

export function errorHandler(err: Error, c: Context) {
  const requestId = c.get("requestId") as string | undefined;

  if (err instanceof HTTPException) {
    return c.json({ error: err.message }, err.status);
  }

  if (err instanceof ZodError) {
    return c.json({ error: "validation_error", details: err.flatten() }, 400);
  }

  logger.error({ err, requestId }, "unhandled error");
  return c.json({ error: "internal_server_error" }, 500);
}
