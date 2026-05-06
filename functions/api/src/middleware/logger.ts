import { createMiddleware } from "hono/factory";
import { logger } from "@/lib/logger";

export const requestLogger = createMiddleware(async (c, next) => {
  const start = performance.now();
  const requestId = c.req.header("x-cloud-trace-context") ?? crypto.randomUUID();
  c.set("requestId", requestId);

  await next();

  const durationMs = Math.round(performance.now() - start);
  logger.info(
    {
      requestId,
      method: c.req.method,
      path: c.req.path,
      status: c.res.status,
      durationMs,
    },
    "request",
  );
});
