# syntax=docker/dockerfile:1
FROM node:24-alpine AS deps
WORKDIR /app

COPY --from=ghcr.io/pnpm/pnpm:12.16.1-alpine /opt/pnpm /opt/pnpm
RUN ln -s /opt/pnpm/pnpm /usr/local/bin/pnpm
RUN pnpm config set store-dir /pnpm/store

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# Store fetched packages in a layer restored by the GitHub Actions cache.
RUN pnpm fetch

COPY apps/gallery/package.json ./apps/gallery/package.json
COPY packages/ui/package.json ./packages/ui/package.json
RUN pnpm install --frozen-lockfile --offline --package-import-method=copy

FROM deps AS builder
ENV NEXT_TELEMETRY_DISABLED=1

COPY apps/gallery ./apps/gallery
COPY packages/ui ./packages/ui
RUN pnpm --filter @ofluent/gallery build

FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/apps/gallery/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/gallery/public ./apps/gallery/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/gallery/.next/static ./apps/gallery/.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "apps/gallery/server.js"]
