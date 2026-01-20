#!/bin/bash
SECRETS_DIR="./infra/docker/secrets/dev"
mkdir -p "$SECRETS_DIR"

ensure_secret() {
  FILE="$SECRETS_DIR/$1"
  if [ ! -f "$FILE" ]; then
    if command -v openssl >/dev/null; then
      openssl rand -hex 24 | tr -d '\n' >"$FILE"
    else
      echo "dev_$1" >"$FILE"
    fi
    echo "Generated secret: $1"
  else
    echo "Secret exists: $1"
  fi
}

ensure_secret "db_root_pass"
ensure_secret "s3_root_pass"
ensure_secret "nats_api_ai_password"
