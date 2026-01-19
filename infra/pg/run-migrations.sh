#!/bin/bash
set -e

CONTAINER_NAME="strawberry-db"

# Check if container is running
if ! docker ps --format '{{.Names}}' | grep -q "^${CONTAINER_NAME}$"; then
  echo "Error: Container ${CONTAINER_NAME} is not running."
  echo "Please run 'make up' first."
  exit 1
fi

# Load env vars from .env in the root if it exists
if [ -f .env ]; then
  # Export variables from .env, ignoring comments
  export $(grep -v '^#' .env | xargs)
fi

DB_USER=${POSTGRES_USER:-postgres}
DB_NAME=${POSTGRES_DB:-postgres}

echo "Target Database: $DB_NAME (User: $DB_USER) in container $CONTAINER_NAME"

# Find migrations
MIGRATIONS_DIR="infra/pg/migrations"

if [ ! -d "$MIGRATIONS_DIR" ]; then
  echo "Error: Migrations directory $MIGRATIONS_DIR not found."
  exit 1
fi

for file in "$MIGRATIONS_DIR"/*.sql; do
    [ -e "$file" ] || continue
    echo "Applying $file..."
    docker exec -i "$CONTAINER_NAME" psql -U "$DB_USER" -d "$DB_NAME" < "$file"
done

echo "All migrations applied successfully."
