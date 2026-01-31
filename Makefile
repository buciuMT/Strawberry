all: dev

secrets:
	./scripts/generate-dev-secrets.sh

enviroment: secrets
	./scripts/generate-env.sh ./infra/docker/ ./apps/api/ ./apps/ai_service/ ./apps/app/

up: enviroment
	docker compose -f infra/docker/docker-compose.dev.yml up -d

down:
	docker compose -f infra/docker/docker-compose.dev.yml down -v

logs:
	docker compose -f infra/docker/docker-compose.dev.yml logs -f

restart: down up

# Development
app:
	pnpm turbo dev --filter=@strawberry/app

api:
	cd apps/api && cargo run --bin strawberry_api

ai-service:
	cd apps/ai_service && cargo run --bin strawberry_ai

ext:
	cd apps/browser-extension && pnpm dev

# Helpers
check:
	cargo check
	pnpm turbo typecheck

fmt:
	cargo fmt
	pnpm turbo fmt

MIGRATION_NAME := $(word 2, $(MAKECMDGOALS))

# Create a new migration file
migrate-add:
	@if [ -z "$(MIGRATION_NAME)" ]; then echo "Usage: make migrate-add <name>"; exit 1; fi
	sqlx migrate add -t -r $(MIGRATION_NAME) --source infra/pg/migrations

# Run pending migrations
migrate:
	set -a && . ./apps/api/.env && set +a && export DATABASE_URL=$$DB_CONNECTION_URL && sqlx migrate run --source infra/pg/migrations

seed-app:
	cd apps/app && pnpm db:seed

%:
	@: