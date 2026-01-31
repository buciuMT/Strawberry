ARG RUST_VERSION=1.92
ARG APP_NAME=strawberry_ai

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

ENTRYPOINT ["/app/strawberry_ai"]


# ARG RUST_VERSION=1.92
# ARG APP_NAME=strawberry_ai

# FROM docker.io/library/rust:${RUST_VERSION}-bookworm AS base
# RUN curl -L --proto '=https' --tlsv1.2 -sSf https://raw.githubusercontent.com/cargo-bins/cargo-binstall/main/install-from-binstall-release.sh | bash

# # ---------------------------------------------------
# # 1. PLANNER
# # This stage generates the recipe.json.
# # It needs the full source code to resolve the workspace members.
# # ---------------------------------------------------
# FROM base AS planner
# WORKDIR /app
# RUN cargo binstall cargo-chef
# COPY . .
# RUN cargo chef prepare --recipe-path recipe.json

# # ---------------------------------------------------
# # 2. CACHER
# # This stage compiles dependencies.
# # It is cached based on the hash of recipe.json.
# # ---------------------------------------------------
# FROM base AS cacher
# ARG APP_NAME
# WORKDIR /app
# RUN cargo binstall cargo-chef sccache --locked

# ENV RUSTC_WRAPPER=sccache \
#   SCCACHE_DIR=/sccache

# COPY --from=planner /app/recipe.json recipe.json

# # Build dependencies - this is the cacheable layer
# RUN --mount=type=cache,target=/usr/local/cargo/registry,sharing=locked \
#   --mount=type=cache,target=/usr/local/cargo/git,sharing=locked \
#   --mount=type=cache,target=$SCCACHE_DIR,sharing=locked \
#   cargo chef cook --release --recipe-path recipe.json

# # ---------------------------------------------------
# # 3. BUILDER
# # This stage builds the actual application binary.
# # ---------------------------------------------------
# FROM base AS builder
# ARG APP_NAME
# WORKDIR /app

# # Copy compiled dependencies from the cacher stage
# COPY --from=cacher /app/target target
# COPY --from=cacher /usr/local/cargo /usr/local/cargo

# # Copy full source code
# COPY . .

# # Build the specific binary
# RUN --mount=type=cache,target=/usr/local/cargo/registry,sharing=locked \
#   --mount=type=cache,target=/usr/local/cargo/git,sharing=locked \
#   cargo build --release --bin ${APP_NAME}

# # ---------------------------------------------------
# # 4. RUNTIME
# # Minimal runtime image
# # ---------------------------------------------------
# FROM gcr.io/distroless/cc-debian12 AS runtime

# ARG APP_NAME

# USER nonroot:nonroot

# COPY --from=builder --chown=nonroot:nonroot /app/target/release/${APP_NAME} /app/${APP_NAME}

# ENTRYPOINT ["/app/strawberry_ai"]
