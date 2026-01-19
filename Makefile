.PHONY: all up down restart logs install dev-ui dev-api check fmt setup-env

# Project Setup
setup-env:
	find . -name ".env.example" -exec sh -c 'cp -n "{}" "$$(dirname "{}")/.env"' \;

install:
	pnpm install

# Docker
up:
	docker compose -f infra/docker/docker.compose.yml up -d

down:
	docker compose -f infra/docker/docker.compose.yml down

restart: down up

logs:
	docker compose -f infra/docker/docker.compose.yml logs -f

# Development
dev-ui:
	pnpm turbo dev --filter=@strawberry/app

dev-api:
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
