import type { HealthResponse } from "@anchor/shared-types";
import { Hono } from "hono";

const startedAt = Date.now();

export const healthRoutes = new Hono().get("/", (c) => {
  const body: HealthResponse = {
    status: "ok",
    uptime: Math.floor((Date.now() - startedAt) / 1000),
    version: process.env.GIT_SHA ?? "dev",
  };
  return c.json(body);
});
