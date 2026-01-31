# Contributing to Strawberry

Thank you for contributing to Strawberry! Follow these guidelines to get started.

## Prerequisites

This project uses [Nix](https://nixos.org/) with [Flakes](https://nixos.wiki/wiki/Flakes) to manage dependencies and the development environment.

- **Nix**: Ensure Nix is installed.
- **Flakes**: Ensure Flakes are enabled in your Nix configuration.
- **direnv** (Optional but recommended): For automatic environment loading.

To enter the development shell:
```bash
nix develop
# or if using direnv
direnv allow
```

## Quick Start

1.  **Generate Secrets**
    Generate the necessary development secrets.
    ```bash
    make secrets
    ```

2.  **Start Infrastructure**
    This will start the Docker containers (Postgres, etc.).
    ```bash
    make up
    ```

3.  **Run Migrations**
    Apply database migrations.
    ```bash
    make migrate
    ```

4.  **Configure Environment**
    Copy the generated secrets to the correct `.env` files.
    *(Note: `make up` may attempt to do this, but verify `.env` files in `apps/app`, `apps/api` are correct)*

5.  **Start Applications**
    
    - **Frontend**:
      ```bash
      make app
      ```
    
    - **Backend API**:
      ```bash
      make api
      ```

    - **AI Service**:
      ```bash
      make ai-service
      ```
    
    - **Browser Extension**:
      ```bash
      make ext
      ```

## Development Workflow

1. **Pick an issue** from [GitHub Issues](../../issues) (look for `good-first-issue`)
2. **Create a branch**: `feature/US-X.X-name` or `bugfix/issue-number-name`
3. **Write code** following style guidelines below
4. **Test** your changes locally
5. **Commit** using [Conventional Commits](https://www.conventionalcommits.org/)
6. **Create PR** and link to the issue

## Code Standards

### Rust
- Follow standard Rust idioms
- Use `cargo fmt` for formatting
- Use `cargo clippy` for linting
- Write tests for logic

### TypeScript
- Use `biome` for formatting and linting
- Follow the rules defined in `biome.jsonc`

## Commit Format

```
<type>(<scope>): <subject>

Types: feat, fix, docs, style, refactor, test, chore
Scopes: auth, search, ai, extension, frontend, backend
```

**Example**: `feat(auth): add JWT authentication`

## Pull Request Checklist

- [ ] Code follows style guidelines
- [ ] Tests added and passing
- [ ] Documentation updated
- [ ] Issue linked in PR

## Issue Templates

Use GitHub issue templates:
- User Story
- Bug Report
- Feature Request
- Epic

## Questions?

- Check [docs/](./docs/)
- Ask in GitHub Discussions

Thank you for contributing! 🚀
