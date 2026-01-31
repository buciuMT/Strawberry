#!/bin/sh
set -euo pipefail

SECRETS_DIR="./infra/docker/secrets/dev"

declare -A DEFAULTS=(
  ["HTTP_PORT"]="8080"
  ["ENVIRONMENT"]="development"
  ["BETTER_AUTH_URL"]="http://localhost:5173"
  ["BETTER_AUTH_SECRET"]="dev_secret_placeholder"
)

get_secret() {
  local name="$1"
  local file="$SECRETS_DIR/$name"
  if [[ -f "$file" ]]; then
    cat "$file"
  else
    echo "Secret file not found: $file" >&2
    exit 1
  fi
}

process_env_example() {
  local example_file="$1"
  local target_file="${example_file%.example}"
  local dir
  dir="$(dirname "$example_file")"
  local secret_file="$dir/.secret"
  local keys_file="$dir/.keys"

  echo "Processing: $example_file → $target_file"

  mkdir -p "$dir"
  local tmp_file
  tmp_file="$(mktemp)"

  # Process .env.example
  while IFS= read -r line || [[ -n "$line" ]]; do
    if [[ "$line" =~ ^[[:space:]]*# ]] || [[ -z "${line// /}" ]]; then
      echo "$line"
      continue
    fi

    local processed="$line"
    while [[ "$processed" =~ \`,([^,]+),\` ]]; do
      local secret_name="${BASH_REMATCH[1]}"
      local secret_val
      secret_val="$(get_secret "$secret_name")"
      local escaped_val="${secret_val//\//\\/}"
      processed="${processed//\`,${secret_name},\`/$escaped_val}"
    done

    if [[ "$processed" =~ ^([[:alnum:]_]+)=?$ ]]; then
      local key="${BASH_REMATCH[1]}"
      local val="${processed#*=}"
      if [[ -z "$val" ]]; then
        local default_val
        default_val="$(get_default "$key")"
        if [[ -n "$default_val" ]]; then
          processed="$key=$default_val"
        fi
      fi
    fi

    echo "$processed"
  done <"$example_file" >"$tmp_file"

  # Append .secret
  if [[ -f "$secret_file" ]]; then
    echo "" >>"$tmp_file"
    echo "# --- Appended from .secret ---" >>"$tmp_file"
    cat "$secret_file" >>"$tmp_file"
  fi

  # Append .keys
  if [[ -f "$keys_file" ]]; then
    echo "" >>"$tmp_file"
    echo "# --- Appended from .keys ---" >>"$tmp_file"
    cat "$keys_file" >>"$tmp_file"
  fi

  mv "$tmp_file" "$target_file"
  echo "Generated: $target_file"
}

# Find all .env.example files in given directories (non-recursive)
find_env_examples() {
  local dir="$1"
  if [[ ! -d "$dir" ]]; then
    echo "Not a directory: $dir" >&2
    return
  fi

  find "$dir" -maxdepth 1 -type f -name ".env.example" | while IFS= read -r file; do
    process_env_example "$file"
  done
}

if [[ $# -eq 0 ]]; then
  echo "Usage: $0 <folder> [folder2...]" >&2
  echo "Example: $0 apps/api" >&2
  echo "         $0 ." >&2
  exit 1
fi

if [[ ! -d "$SECRETS_DIR" ]] || [[ -z "$(ls -A "$SECRETS_DIR" 2>/dev/null)" ]]; then
  echo "Secrets missing. Generating..."
  ./scripts/generate-dev-secrets.sh
fi

for dir in "$@"; do
  find_env_examples "$dir"
done

echo "done"
