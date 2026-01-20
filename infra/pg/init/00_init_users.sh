#!/bin/bash
set -e

AUTH_PASS=$(cat /run/secrets/auth_db_pass)
API_PASS=$(cat /run/secrets/api_db_pass)

echo "$AUTH_PASS"

echo ">>> Creating Service Users..."

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
    CREATE USER auth_user WITH PASSWORD '$AUTH_PASS';
    CREATE USER api_user  WITH PASSWORD '$API_PASS';
EOSQL
