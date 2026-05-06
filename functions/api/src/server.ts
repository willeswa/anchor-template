import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { env } from "@/env";
import { logger } from "@/lib/logger";
import { errorHandler } from "@/middleware/error-handler";
import { requestLogger } from "@/middleware/logger";
import { healthRoutes } from "@/routes/health";

const app = new Hono();

app.use("*", requestLogger);
app.use(
  "/api/*",
  cors({
    origin: env.WEB_PUBLIC_URL,
    credentials: true,
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  }),
);

app.route("/health", healthRoutes);

// TODO: mount feature routes here
// app.route("/api/conversations", conversationsRoutes);
// app.route("/api/people", peopleRoutes);
// app.route("/auth", authRoutes);
// app.route("/webhooks", webhookRoutes);
// app.route("/cron", cronRoutes);

app.notFound((c) => c.json({ error: "not_found" }, 404));
app.onError(errorHandler);

const port = env.API_PORT;

serve({ fetch: app.fetch, port }, (info) => {
  logger.info({ port: info.port, env: env.NODE_ENV }, "anchor-api listening");
});

export type AppType = typeof app;
