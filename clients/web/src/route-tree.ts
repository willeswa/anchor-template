/**
 * Manual route tree (Anchor v1).
 *
 * If you adopt TanStack Router's file-based routing, replace this with the
 * generated `routeTree.gen.ts` and remove this file. For v1 we keep it
 * explicit — fewer moving parts when there are only a handful of routes.
 */

import type { QueryClient } from "@tanstack/react-query";
import { createRootRoute, createRoute, Outlet } from "@tanstack/react-router";
import { TodayRoute } from "./routes/today";

const rootRoute = createRootRoute<{ queryClient: QueryClient }>({
  component: Outlet,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: TodayRoute,
});

export const routeTree = rootRoute.addChildren([indexRoute]);
