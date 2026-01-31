FROM rust:alpine AS builder

RUN apk add --no-cache musl-dev openssl-dev

RUN cargo install sqlx-cli --no-default-features --features postgres --version 0.7.3

FROM alpine:latest

RUN apk add --no-cache libssl3 ca-certificates

COPY --from=builder /usr/local/cargo/bin/sqlx /usr/local/bin/sqlx

CMD ["sqlx", "--help"]
