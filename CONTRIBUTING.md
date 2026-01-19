# Contributing to Strawberry

Thank you for contributing to Strawberry! Follow these guidelines to get started.

## Prerequisites

To setup the project, you need to have the following installed:
- **TypeScript/JavaScript**: [Node.js](https://nodejs.org/) v24 and [pnpm](https://pnpm.io/)
- **Rust**: [Rust](https://www.rust-lang.org/) v1.92

## Quick Start

```bash
# Clone and setup
git clone https://github.com/unibuc-ro/proiect-inginerie-software-crft.git
cd proiect-inginerie-software-crft
docker-compose -f infra/docker/docker-compose.yml up -d

# Create a branch
git checkout -b feature/US-X.X-description

# Make changes, commit, and push
git commit -m "feat(scope): description"
git push origin feature/US-X.X-description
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
