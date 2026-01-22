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

### Roadmap & Status
*   **Phase 1 (MVP):** Auth, Extension, Content Processing, Search, Visual Previews.
*   **Phase 2:** Semantic Search (Vector embeddings), Import/Export, Dark Mode.
*   **Phase 3:** Collaboration, Mobile Apps, Advanced AI (Recommendations).

> For detailed tracking, see [docs/BACKLOG.md](./docs/BACKLOG.md) and [docs/FEATURES.md](./docs/FEATURES.md).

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
    - `strawberry_routes_macro`: Proc-macros for routing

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
    make secrets    # Generates development secrets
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

### Development Workflow

Use the `Makefile` for common tasks:

| Command | Description |
| :--- | :--- |
| `make app` | Start the **Frontend** (TanStack Start) |
| `make api` | Start the **Backend** (Rust/Axum) |
| `make ext` | Start the **Browser Extension** (WXT) |
| `make check` | Run type checking and cargo check |
| `make fmt` | Format code (Rust & TS/JS) |
| `make up` | Start Docker infrastructure (Postgres, S3) |
| `make down` | Stop Docker infrastructure |
| `make migrate` | Run pending SQL migrations |
| `make secrets` | Generate fresh dev secrets |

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
- **`api-sdk/`**: TypeScript client for the API (OpenAPI).
- **`ui/`**: Shared React component library.
- **`theme/`**: Design tokens, Tailwind config, and fonts.
- **`form-kit/`**: Form logic and components.
- **`utils/`**: Shared TypeScript utilities.
- **`tsconfig/`**: Shared TypeScript configurations.

### `infra/`
- **`docker/`**: Docker Compose configurations.
- **`pg/`**: PostgreSQL configuration and migrations.

## 📝 Conventions

*   **Commits:** Follow [Conventional Commits](https://www.conventionalcommits.org/) (e.g., `feat(auth): add login`).
*   **Styling:**
    *   **Rust:** `cargo fmt` and `cargo clippy`.
    *   **TS/JS:** `biome` (configured in `biome.jsonc`).
*   **Architecture:**
    *   **Backend:** Modular monolith with Rust crates.
    *   **Frontend:** TanStack Start for full-stack React (SSR/Client).
    *   **Shared UI:** Both the web application and browser extension import shared components from `packages/ui` and design tokens from `packages/theme`, ensuring a unified user experience.
