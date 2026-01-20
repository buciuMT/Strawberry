all: dev

secrets:
	./scripts/generate-dev-secrets.sh

up: secrets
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

# Helpers
check:
	cargo check
	pnpm turbo typecheck

fmt:
	cargo fmt
	pnpm turbo fmt

migrate:
	./infra/pg/run-migrations.sh
