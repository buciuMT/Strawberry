# Strawberry - AI-Powered Digital Archive

**Strawberry** is an open-source, AI-powered digital archive designed to help knowledge workers synthesize and connect saved content. It acts as a "second brain," moving beyond simple bookmarking to intelligent retrieval and knowledge mapping.

## 🌟 Product Vision & Features

**Goal:** Create a personalized knowledge repository that anticipates gaps and turns raw links into searchable intelligence.

### Core Capabilities (MVP)
*   **One-Click Bookmarking:** Browser extensions (Chrome/Firefox) for instant saving.
*   **Smart Content Extraction:** Automatically cleans articles (removes ads/nav) and preserves full HTML archives.
*   **AI Intelligence:**
    *   **Auto-Summarization:** Generates TL;DR summaries (2-3 sentences).
    *   **Auto-Tagging:** AI-suggested tags for effortless organization.
*   **Search & Discovery:** Full-text search across titles, content, and tags.
*   **Organization:** Nested collections, folders, and visual previews (screenshots).

### Roadmap Phases
*   **Phase 1 (MVP):** Auth, Extension, Content Processing, Search, Visual Previews.
*   **Phase 2:** Semantic Search (Vector embeddings), Import/Export, Dark Mode.
*   **Phase 3:** Collaboration, Mobile Apps, Advanced AI (Recommendations).

## 🛠 Tech Stack

### Monorepo & Tooling
- **Manager:** Turborepo + pnpm workspaces + Cargo workspace
- **Linting/Formatting:** Biome (TS/JS), Rustfmt/Clippy (Rust)
- **Infrastructure:** Docker Compose

### Backend (`apps/api`, `crates/*`)
- **Language:** Rust
- **Framework:** Axum
- **Database:** PostgreSQL (accessed via SQLx)
- **Observability:** OpenTelemetry + Tracing
- **Internal Crates:**
    - `strawberry_auth`: Authentication logic
    - `strawberry_foundation`: Core utilities (clock, random, secrets)
    - `strawberry_tracing`: O11y setup

### Frontend (`apps/app`)
- **Framework:** React with TanStack Start (SSR)
- **Routing:** TanStack Router
- **Styling:** Tailwind CSS (`@strawberry/theme`)
- **UI Components:** Shared library (`@strawberry/ui`)
- **Auth:** Better Auth
- **State/Data:** TanStack Query

### Browser Extension (`apps/browser-extension`)
- **Framework:** WXT (Web Extension Framework)
- **UI:** React with Shared library (`@strawberry/ui`)

## 🚀 Getting Started

### Prerequisites
- **Node.js:** v24+
- **pnpm:** v10+
- **Rust:** v1.92+
- **Docker & Docker Compose**

### Installation & Setup

1.  **Environment Setup:**
    ```bash
    make setup-env  # Copies .env.example to .env recursively
    ```

2.  **Install Dependencies:**
    ```bash
    make install    # Runs pnpm install
    ```

3.  **Start Infrastructure (Postgres):**
    ```bash
    make up         # Starts Docker containers
    make migrate    # Runs database migrations
    ```

### Running the Application

*   **Frontend (App):**
    ```bash
    make dev-ui
    # OR
    pnpm turbo dev --filter=@strawberry/app
    ```

*   **Backend (API):**
    ```bash
    make dev-api
    # OR
    cd apps/api && cargo run --bin strawberry_api
    ```

*   **Browser Extension:**
    ```bash
    cd apps/browser-extension
    pnpm dev        # Starts WXT dev server (Chromium)
    pnpm dev:firefox
    ```

### Common Commands (`Makefile`)

| Command | Description |
| :--- | :--- |
| `make setup-env` | Initialize `.env` files from templates |
| `make install` | Install Node dependencies via pnpm |
| `make up` | Start Docker infrastructure (detached) |
| `make down` | Stop Docker infrastructure |
| `make logs` | View Docker logs |
| `make migrate` | Run SQL migrations |
| `make check` | Run `cargo check` and `pnpm typecheck` |
| `make fmt` | Format code (Rust & TS/JS) |

## 📂 Project Structure

### `apps/`
- **`api/`**: Main Rust backend server.
- **`app/`**: Main React web application (TanStack Start).
- **`browser-extension/`**: WXT-based browser extension.

### `crates/` (Rust Workspace Members)
- **`strawberry_auth/`**: Authentication actors and providers.
- **`strawberry_foundation/`**: Low-level building blocks.
- **`strawberry_tracing/`**: Telemetry configuration.
- **`strawberry_routes_macro/`**: Proc-macros for routing.

### `packages/` (Node Workspace Members)
- **`api-sdk/`**: TypeScript client for the API.
- **`ui/`**: Shared React component library.
- **`theme/`**: Design tokens, Tailwind config, and fonts.
- **`form-kit/`**: Form logic and components.
- **`utils/`**: Shared TypeScript utilities.

### `infra/`
- **`docker/`**: `docker.compose.yml`
- **`pg/`**: PostgreSQL configuration and migrations.

## 📝 Conventions

*   **Commits:** Follow [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat(auth): add login`).
*   **Styling:**
    *   **Rust:** `cargo fmt` and `cargo clippy`.
    *   **TS/JS:** `biome` (configured in `biome.jsonc`).
*   **Architecture:**
    *   The backend likely follows a modular monolith or service-oriented pattern within the monorepo.
    *   The frontend uses TanStack Start for full-stack React capabilities (SSR/Client).
    *   **UI Consistency:** Both the web application and browser extension import shared components from `packages/ui` and design tokens from `packages/theme`, ensuring a unified user experience across all touchpoints.