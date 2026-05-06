# syntax=docker/dockerfile:1.7
# Multi-stage build for the Anchor API. Final image is a slim Node 22.

FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@9.12.0 --activate
WORKDIR /repo

# ---- deps ----
FROM base AS deps
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json ./
COPY functions/api/package.json functions/api/package.json
COPY packages/db/package.json packages/db/package.json
COPY packages/shared-types/package.json packages/shared-types/package.json
COPY packages/utils/package.json packages/utils/package.json
RUN pnpm install --frozen-lockfile

# ---- build ----
FROM deps AS build
COPY tsconfig.base.json ./
COPY functions/api ./functions/api
COPY packages ./packages
RUN pnpm --filter @anchor/api build

# ---- runner ----
FROM node:22-alpine AS runner
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /repo/functions/api/dist ./dist
COPY --from=build /repo/functions/api/package.json ./package.json
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/packages ./packages
USER node
EXPOSE 8080
CMD ["node", "dist/server.js"]
