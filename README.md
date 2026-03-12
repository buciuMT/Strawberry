# 🍓 Strawberry

## THIS IS A UNIVERSITY PROJECT, while working, it is not production ready

**AI-Powered Digital Archive for Knowledge Workers**

Strawberry is an open-source, AI-powered digital archive designed to act as your "second brain." It moves beyond simple bookmarking by automatically synthesizing, connecting, and organizing your saved content for intelligent retrieval.

## 🌟 Features

- **One-Click Bookmarking**: Instantly save content via Chrome/Firefox extensions.
- **Smart Extraction**: Automatically cleans articles, removing ads and clutter while preserving the full archive.
- **AI Intelligence**:
  - **Auto-Summarization**: Get instant TL;DR summaries (2-3 sentences).
  - **Auto-Tagging**: Intelligent tag suggestions for effortless organization.
- **Search & Discovery**: Full-text search across titles, content, and tags.
- **Organization**: Nested collections, folders, and visual previews.

## 🚀 Getting Started

### Prerequisites

- **Node.js**: v24+
- **pnpm**: v10+
- **Rust**: v1.92+
- **Docker & Docker Compose**
- **Nix** (Optional, for environment management)

### Installation

1.  **Environment Setup**
    ```bash
    make setup-env  # Copies .env.example files
    make secrets    # Generates development secrets
    ```

2.  **Install Dependencies**
    ```bash
    make install
    ```

3.  **Start Infrastructure**
    ```bash
    make up         # Starts Docker containers (Postgres, S3, etc.)
    make migrate    # Runs database migrations
    ```

### Running the App

Use the provided `Makefile` to run different parts of the application:

| Command | Description |
| :--- | :--- |
| `make app` | Start the **Frontend** (TanStack Start) |
| `make api` | Start the **Backend** (Rust/Axum) |
| `make ext` | Start the **Browser Extension** (WXT) |

## 🛠 Tech Stack

- **Monorepo**: Turborepo, pnpm workspaces, Cargo workspace
- **Backend**: Rust (Axum, SQLx, OpenTelemetry)
- **Frontend**: React (TanStack Start, TanStack Query, Tailwind CSS)
- **Database**: PostgreSQL
- **Infrastructure**: Docker Compose

## 📂 Project Structure

- **`apps/`**: Applications (API, Web App, Browser Extension)
- **`crates/`**: Rust shared libraries and crates
- **`packages/`**: Node.js shared packages (UI, SDK, Theme)
- **`infra/`**: Infrastructure configuration (Docker, Postgres)

## 📖 Documentation

- [Features & Roadmap](./docs/FEATURES.md)
- [User Stories](./docs/USER_STORIES.md)
- [Backlog](./docs/BACKLOG.md)
- [Contributing Guide](./CONTRIBUTING.md)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details on how to get started.

---

> _"The goal is to create a personalized knowledge repository that anticipates gaps and turns raw links into searchable intelligence."_
