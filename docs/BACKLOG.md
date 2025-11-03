# Product Backlog

## Labels

**Type**: `epic`, `user-story`, `bug`, `enhancement`, `documentation`, `technical-debt`

**Priority**: `P0-critical`, `P1-high`, `P2-medium`, `P3-low`

**Component**: `backend`, `frontend`, `extension`, `ai-service`, `infrastructure`, `database`

**Status**: `blocked`, `in-progress`, `needs-review`, `needs-testing`, `ready-for-dev`

## Phase 1: MVP (~170 pts)

### Epic 1: Authentication (15 pts, P0)
- [ ] US-1.1: User Registration (3 pts, P0)
- [ ] US-1.2: User Login (2 pts, P0)
- [ ] US-1.3: OAuth Social Login (5 pts, P1)
- [ ] TECH-1.1: PostgreSQL schema (3 pts, P0)
- [ ] TECH-1.2: JWT middleware (2 pts, P0)

### Epic 2: Browser Extension (18 pts, P0)
- [ ] US-2.1: Install Extension (3 pts, P0)
- [ ] US-2.2: One-Click Bookmark (5 pts, P0)
- [ ] US-2.3: Quick Bookmark with Tags (3 pts, P1)
- [ ] US-2.4: Context Menu Bookmarking (2 pts, P2)
- [ ] TECH-2.1: WebExtensions API (3 pts, P0)
- [ ] TECH-2.2: Extension-Backend comm (2 pts, P0)

### Epic 3: Content Processing (32 pts, P0)
- [ ] US-3.1: Content Extraction (8 pts, P0)
- [ ] US-7.3: Archive Preservation (8 pts, P0)
- [ ] TECH-3.1: Job queue (5 pts, P0)
- [ ] TECH-3.2: Readability.js (3 pts, P0)
- [ ] TECH-3.3: Object storage (3 pts, P0)
- [ ] TECH-3.4: Content scraping (5 pts, P0)

### Epic 4: AI Features (29 pts, P0)
- [ ] US-3.2: AI Summary (8 pts, P0)
- [ ] US-3.3: Auto Tag Generation (8 pts, P0)
- [ ] US-3.4: Multiple Summary Lengths (3 pts, P2)
- [ ] TECH-4.1: Python AI service (5 pts, P0)
- [ ] TECH-4.2: OpenAI/Claude API (3 pts, P0)
- [ ] TECH-4.3: AI job queue (2 pts, P0)

### Epic 5: Search (21 pts, P0)
- [ ] US-4.1: Full-Text Search (8 pts, P0)
- [ ] US-4.2: Advanced Filters (5 pts, P1)
- [ ] US-4.4: Saved Searches (3 pts, P2)
- [ ] TECH-5.1: Search indexing (3 pts, P0)
- [ ] TECH-5.2: Search API (2 pts, P0)

### Epic 6: Organization (24 pts, P1)
- [ ] US-5.1: Create Collections (5 pts, P1)
- [ ] US-5.2: Nested Collections (5 pts, P2)
- [ ] US-5.3: Bulk Operations (3 pts, P1)
- [ ] US-5.4: Tag Management (3 pts, P1)
- [ ] TECH-6.1: Collection data model (2 pts, P1)
- [ ] TECH-6.2: Collection API (3 pts, P1)
- [ ] TECH-6.3: Tag management UI (3 pts, P1)

### Epic 7: Visual Features (18 pts, P1)
- [ ] US-6.1: Page Screenshots (8 pts, P1)
- [ ] US-6.2: Grid/List Views (2 pts, P2)
- [ ] TECH-7.1: Headless browser (5 pts, P1)
- [ ] TECH-7.2: Lazy loading (3 pts, P1)

### Epic 8: Data Management (13 pts, P1)
- [ ] US-7.1: Export Bookmarks (5 pts, P1)
- [ ] US-7.2: Import Bookmarks (8 pts, P2)

## Phase 2: Post-MVP

### Epic 9: Semantic Search (21 pts, P1)
- [ ] US-4.3: Semantic Search (13 pts, P1)
- [ ] TECH-9.1: Vector database (5 pts, P1)
- [ ] TECH-9.2: Generate embeddings (3 pts, P1)

### Epic 10: UX Enhancements (13 pts, P2)
- [ ] US-8.1: Dark Mode (2 pts, P2)
- [ ] US-8.2: Keyboard Shortcuts (3 pts, P2)
- [ ] FEAT-10.1: Onboarding flow (3 pts, P2)
- [ ] FEAT-10.2: Empty states (2 pts, P2)
- [ ] FEAT-10.3: Performance (3 pts, P2)

### Epic 11: API & Integrations (16 pts, P1)
- [ ] US-9.1: REST API (8 pts, P1)
- [ ] TECH-11.1: API docs (3 pts, P1)
- [ ] TECH-11.2: Rate limiting (2 pts, P1)
- [ ] TECH-11.3: Client libraries (3 pts, P2)

## Phase 3: Future

### Epic 12: Collaborative (34 pts, P3)
- [ ] FEAT-12.1: Shared Collections (8 pts, P3)
- [ ] FEAT-12.2: Collaborative Editing (13 pts, P3)
- [ ] FEAT-12.3: Comments & Annotations (8 pts, P3)
- [ ] FEAT-12.4: Activity Feed (5 pts, P3)

### Epic 13: Mobile Apps (55 pts, P2)
- [ ] FEAT-13.1: React Native foundation (13 pts, P2)
- [ ] FEAT-13.2: iOS app (21 pts, P2)
- [ ] FEAT-13.3: Android app (21 pts, P2)

### Epic 14: Advanced AI (34 pts, P3)
- [ ] FEAT-14.1: Smart Recommendations (13 pts, P3)
- [ ] FEAT-14.2: Content Similarity (8 pts, P3)
- [ ] FEAT-14.3: Auto Categorization (8 pts, P3)
- [ ] FEAT-14.4: Trending Topics (5 pts, P3)

## Infrastructure & Testing

### Infrastructure (26 pts)
- [ ] TECH-INF-1: CI/CD pipeline (5 pts, P0)
- [ ] TECH-INF-2: Docker (3 pts, P0)
- [ ] TECH-INF-3: Staging env (3 pts, P0)
- [ ] TECH-INF-4: Production env (5 pts, P1)
- [ ] TECH-INF-5: Monitoring (5 pts, P1)
- [ ] TECH-INF-6: Error tracking (2 pts, P1)
- [ ] TECH-INF-7: Backup (3 pts, P1)

### Testing (24 pts)
- [ ] TEST-1: Backend tests (3 pts, P0)
- [ ] TEST-2: Frontend tests (3 pts, P0)
- [ ] TEST-3: Integration tests (5 pts, P1)
- [ ] TEST-4: E2E tests (8 pts, P1)
- [ ] TEST-5: Performance testing (5 pts, P2)

### Documentation (11 pts)
- [ ] DOC-1: API docs (3 pts, P1)
- [ ] DOC-2: Setup guide (2 pts, P0)
- [ ] DOC-3: Architecture (2 pts, P1)
- [ ] DOC-4: User guide (3 pts, P2)
- [ ] DOC-5: Contributing (1 pt, P2)

## GitHub Projects Workflow

**Columns**: Backlog → Ready for Dev → In Progress → In Review → Testing → Done

**Branch naming**: `feature/US-X.X-short-description`
