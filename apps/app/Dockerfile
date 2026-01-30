ARG NODE_VERSION=24


FROM node:${NODE_VERSION}-alpine3.20 AS base

RUN corepack enable

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"

FROM base AS builder
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install turbo --global
COPY . .
RUN turbo prune @strawberry/app --docker

FROM base AS installer
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY --from=builder /app/out/json/ .
RUN pnpm install --frozen-lockfile

COPY --from=builder /app/out/full/ .
RUN pnpm turbo run build

FROM gcr.io/distroless/nodejs${NODE_VERSION}-debian12 AS runner
WORKDIR /app

ENV NODE_ENV=production \
  NODE_OPTIONS="--enable-source-maps"

COPY --from=installer --chown=nonroot:nonroot /app/apps/app/.output ./

CMD ["server/index.mjs"]
