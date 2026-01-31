ARG RUST_VERSION=1.92
ARG APP_NAME=strawberry_api

FROM docker.io/library/rust:${RUST_VERSION}-bookworm AS base
ARG APP_NAME
ENV RUSTUP_TOOLCHAIN=${RUST_VERSION}
WORKDIR /app

RUN curl -L \
  --proto '=https' \
  --tlsv1.2 \
  -sSf https://raw.githubusercontent.com/cargo-bins/cargo-binstall/main/install-from-binstall-release.sh \
  | bash
RUN cargo binstall cargo-chef

FROM base AS planner
COPY . .
RUN cargo chef prepare --recipe-path recipe.json

FROM base AS builder
COPY --from=planner /app/recipe.json recipe.json

RUN --mount=type=cache,target=/usr/local/cargo/registry \
  --mount=type=cache,target=/usr/local/cargo/git \
  cargo chef cook --release --recipe-path recipe.json

COPY . .

RUN --mount=type=cache,target=/usr/local/cargo/registry \
  --mount=type=cache,target=/usr/local/cargo/git \
  cargo build --release --bin ${APP_NAME}

FROM gcr.io/distroless/cc-debian12 AS runtime
ARG APP_NAME
WORKDIR /app

COPY --from=builder --chown=nonroot:nonroot /app/target/release/${APP_NAME} /app/${APP_NAME}

ENTRYPOINT ["/app/strawberry_api"]
