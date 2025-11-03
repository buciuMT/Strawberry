# User Stories & Scenarios

## Overview

This document contains all user stories for Strawberry, the AI-Powered Digital Archive, organized by epics. Each story includes acceptance criteria, priority, and story points estimation.

---

## Epic 1: User Onboarding & Authentication

### US-1.1: User Registration

**As a** new user  
**I want to** create an account with email and password  
**So that** I can start saving and managing my bookmarks securely

**Priority**: P0 (Critical)  
**Story Points**: 3

**Acceptance Criteria**:
- [ ] User can register with valid email and password
- [ ] Password must be at least 8 characters with uppercase, lowercase, and number
- [ ] System validates email format
- [ ] System prevents duplicate email registration
- [ ] User receives confirmation email
- [ ] User can verify email through confirmation link
- [ ] Error messages are clear and helpful

**Scenario 1: Successful Registration**
```gherkin
Given I am on the registration page
When I enter a valid email "user@example.com"
And I enter a strong password "MyPass123!"
And I click "Create Account"
Then I should receive a confirmation email
And I should be redirected to the "Verify Email" page
And my account should be created in the database
```

**Scenario 2: Duplicate Email**
```gherkin
Given an account exists with email "existing@example.com"
When I try to register with "existing@example.com"
Then I should see error "Email already registered"
And I should see a link to "Log in instead"
```

---

### US-1.2: User Login

**As a** registered user  
**I want to** log in with my credentials  
**So that** I can access my saved bookmarks

**Priority**: P0 (Critical)  
**Story Points**: 2

**Acceptance Criteria**:
- [ ] User can log in with email and password
- [ ] System validates credentials
- [ ] User receives JWT token upon successful login
- [ ] Invalid credentials show appropriate error
- [ ] Session persists across browser refresh
- [ ] "Remember me" option keeps user logged in for 30 days
- [ ] Account lockout after 5 failed attempts

**Scenario: Successful Login**
```gherkin
Given I am a registered user with email "user@example.com"
When I enter my correct credentials
And I click "Log In"
Then I should be redirected to my bookmarks dashboard
And I should see my username in the header
And a JWT token should be stored in browser storage
```

---

### US-1.3: OAuth Social Login

**As a** new or existing user  
**I want to** log in using my Google or GitHub account  
**So that** I can quickly access the app without creating a new password

**Priority**: P1 (High)  
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] User can authenticate via Google OAuth
- [ ] User can authenticate via GitHub OAuth
- [ ] New OAuth users are automatically registered
- [ ] Existing email matches link to existing account
- [ ] User profile imports basic info (name, avatar) from OAuth
- [ ] OAuth sessions are properly managed

---

## Epic 2: Browser Extension

### US-2.1: Install Browser Extension

**As a** user  
**I want to** install the browser extension  
**So that** I can easily bookmark pages while browsing

**Priority**: P0 (Critical)  
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] Extension available on Chrome Web Store
- [ ] Extension available on Firefox Add-ons
- [ ] One-click installation process
- [ ] Extension icon appears in browser toolbar
- [ ] Extension requests minimal permissions
- [ ] Clear permission explanations provided

---

### US-2.2: One-Click Bookmark Creation

**As a** user browsing the web  
**I want to** bookmark the current page with one click  
**So that** I can quickly save interesting content without interrupting my workflow

**Priority**: P0 (Critical)  
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] Click extension icon to bookmark current page
- [ ] Visual confirmation appears (badge or notification)
- [ ] Page title, URL, and favicon are captured
- [ ] Bookmark appears in web app within 5 seconds
- [ ] Works on all standard web pages
- [ ] Handles already-bookmarked pages gracefully

**Scenario: Bookmark a New Article**
```gherkin
Given I am logged in and browsing "https://example.com/article"
When I click the bookmark extension icon
Then I should see a success notification "Bookmark saved!"
And the extension icon should show a "bookmarked" state
And the bookmark should appear in my web app dashboard
```

---

## Epic 3: AI Content Processing

### US-3.1: Automatic Content Extraction

**As a** user who bookmarks a page  
**I want to** have the main content automatically extracted  
**So that** I can read and search the full text later

**Priority**: P0 (Critical)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] System extracts clean article content within 10 seconds
- [ ] Removes navigation, ads, and sidebars
- [ ] Preserves article structure (headings, lists, images)
- [ ] Extracts metadata (author, date, description)
- [ ] Stores both raw HTML and cleaned content
- [ ] Works on 90%+ of common article sites
- [ ] Handles errors gracefully with fallback

**Scenario: Bookmark News Article**
```gherkin
Given I bookmark "https://news.example.com/article-123"
When the content extraction process runs
Then the system should extract the article title
And extract the article body text
And remove navigation and ads
And store the clean content in the database
And mark the bookmark as "content extracted"
```

---

### US-3.2: AI-Generated Summary (TL;DR)

**As a** user reviewing my bookmarks  
**I want to** see a short AI-generated summary of each page  
**So that** I can quickly understand what the content is about without reading the full article

**Priority**: P0 (Critical)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Summary generated within 30 seconds of bookmarking
- [ ] Summary is 2-3 sentences for standard articles
- [ ] Summary accurately captures main points
- [ ] Summary visible in bookmark card/list
- [ ] User can regenerate summary if needed
- [ ] Fallback message if summary fails
- [ ] Works in multiple languages

**Scenario: View Summary in Bookmark List**
```gherkin
Given I have bookmarked an article about "Machine Learning Basics"
When I view my bookmarks list
Then I should see a TL;DR summary
And the summary should be 2-3 sentences
And the summary should accurately describe the article content
And I should see a "regenerate" option
```

---

### US-3.3: Automatic Tag Generation

**As a** user who bookmarks content  
**I want to** have tags automatically generated by AI  
**So that** my bookmarks are organized without manual effort

**Priority**: P0 (Critical)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] System generates 3-7 relevant tags per bookmark
- [ ] Tags appear within 30 seconds of bookmarking
- [ ] Tags are relevant to content (>80% user acceptance)
- [ ] Mix of broad and specific tags
- [ ] Suggests existing tags before creating new ones
- [ ] User can edit or remove auto-generated tags
- [ ] Tags are visible in bookmark view

**Scenario: Auto-Tag Technical Article**
```gherkin
Given I bookmark an article about "React Hooks Tutorial"
When the AI tag generation completes
Then I should see tags like ["React", "JavaScript", "Tutorial", "Hooks", "Web Development"]
And I should be able to remove unwanted tags
And I should be able to add additional tags
```

---

### US-3.4: Multiple Summary Lengths

**As a** user  
**I want to** choose different summary lengths (brief, standard, detailed)  
**So that** I can get the right level of detail for my needs

**Priority**: P2 (Medium)  
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] Three summary options: Brief (1 sentence), Standard (2-3), Detailed (paragraph)
- [ ] User can set default preference
- [ ] User can generate different lengths on-demand
- [ ] Each length stored separately

---

## Epic 4: Search & Discovery

### US-4.1: Full-Text Search

**As a** user with many bookmarks  
**I want to** search through all my bookmark content  
**So that** I can quickly find relevant information I saved

**Priority**: P0 (Critical)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Search works on titles, content, summaries, and tags
- [ ] Results returned within 1 second
- [ ] Results ranked by relevance
- [ ] Search highlights matching text
- [ ] Supports fuzzy matching (typo tolerance)
- [ ] Search updates as user types (debounced)
- [ ] Empty state shows helpful suggestions

**Scenario: Search for Content**
```gherkin
Given I have 100+ bookmarks
When I search for "machine learning python"
Then I should see relevant bookmarks within 1 second
And matching text should be highlighted
And results should be sorted by relevance
And I should see snippets with search term context
```

---

### US-4.2: Advanced Search Filters

**As a** power user  
**I want to** filter search results by tags, date, and other criteria  
**So that** I can narrow down my search precisely

**Priority**: P1 (High)  
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] Filter by tags (multiple selection)
- [ ] Filter by date range
- [ ] Filter by collection/folder
- [ ] Filter by content type
- [ ] Combine multiple filters
- [ ] Save filter combinations
- [ ] Clear all filters button

---

### US-4.3: Semantic Search

**As a** user  
**I want to** search using natural language  
**So that** I can find bookmarks based on meaning, not just keywords

**Priority**: P2 (Medium)  
**Story Points**: 13

**Acceptance Criteria**:
- [ ] Natural language queries work (e.g., "articles about getting started with AI")
- [ ] Finds semantically similar content
- [ ] Works across languages
- [ ] "Find similar" feature for any bookmark
- [ ] Results feel intelligent and relevant

---

### US-4.4: Saved Searches

**As a** user who frequently searches for the same things  
**I want to** save my search queries and filters  
**So that** I can quickly re-run common searches

**Priority**: P4 (Low)
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] Save search query + filters with custom name
- [ ] Access saved searches from sidebar
- [ ] Edit or delete saved searches
- [ ] One-click to run saved search

---

## Epic 5: Organization & Management

### US-5.1: Create Collections

**As a** user  
**I want to** organize bookmarks into collections  
**So that** I can group related content together

**Priority**: P3 (Medium)
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] Create collections with custom names
- [ ] Add bookmarks to collections
- [ ] Move bookmarks between collections
- [ ] One bookmark can be in multiple collections
- [ ] Collections visible in sidebar navigation
- [ ] Collection view shows all contained bookmarks

**Scenario: Create Work Collection**
```gherkin
Given I am viewing my bookmarks
When I click "New Collection"
And I enter the name "Work Resources"
And I select 5 bookmarks to add
Then a new collection should be created
And the selected bookmarks should be added to it
And I should see "Work Resources" in my sidebar
```

---

### US-5.2: Nested Collections

**As a** user with many collections  
**I want to** create nested collections/folders  
**So that** I can organize content hierarchically

**Priority**: P2 (Medium)  
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] Create sub-collections within collections
- [ ] Drag-and-drop to reorganize hierarchy
- [ ] Breadcrumb navigation for nested collections
- [ ] Max nesting depth of 5 levels

---
<!-- 
### US-5.3: Bulk Operations

**As a** user managing many bookmarks  
**I want to** perform bulk actions on multiple bookmarks  
**So that** I can efficiently organize my content

**Priority**: P1 (High)  
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] Select multiple bookmarks (checkboxes)
- [ ] Bulk add tags
- [ ] Bulk move to collection
- [ ] Bulk delete
- [ ] Bulk export
- [ ] "Select all" and "Select none" options

--- -->

### US-5.4: Tag Management

**As a** user  
**I want to** view and manage all my tags  
**So that** I can maintain a clean tag system

**Priority**: P1 (High)  
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] View all tags with usage counts
- [ ] Rename tags
- [ ] Merge duplicate tags
- [ ] Delete unused tags
- [ ] Tag color coding
- [ ] Sort tags by name or usage

---

## Epic 6: Visual Features

### US-6.1: Page Screenshots

**As a** user  
**I want to** see a visual preview/screenshot of each bookmarked page  
**So that** I can visually recognize content

**Priority**: P1 (High)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Screenshot captured automatically on bookmark
- [ ] Thumbnail shown in bookmark card
- [ ] Full screenshot on hover/click
- [ ] Screenshot updates if page changes (optional)
- [ ] Fallback to favicon if screenshot fails
- [ ] Lazy loading for performance

**Scenario: View Bookmark with Screenshot**
```gherkin
Given I have bookmarked "https://example.com/article"
When the screenshot is captured
Then I should see a thumbnail in the bookmark list
When I hover over the bookmark
Then I should see a larger preview
```

---

### US-6.2: Grid and List Views

**As a** user  
**I want to** switch between grid and list views  
**So that** I can choose the layout that works best for me

**Priority**: P2 (Medium)  
**Story Points**: 2  

**Acceptance Criteria**:
- [ ] Toggle between grid and list views
- [ ] Preference saved per user
- [ ] Grid shows screenshots prominently
- [ ] List shows more metadata

---

## Epic 7: Data Management

### US-7.1: Export Bookmarks

**As a** user  
**I want to** export my bookmarks  
**So that** I have a backup and can use them elsewhere

**Priority**: P1 (High)  
**Story Points**: 5  

**Acceptance Criteria**:
- [ ] Export to HTML (browser compatible)
- [ ] Export to JSON (with all metadata)
- [ ] Export to CSV
- [ ] Select what to export (all, collection, date range)
- [ ] Include/exclude full content option
- [ ] Download starts immediately

**Scenario: Export to HTML**
```gherkin
Given I have 50 bookmarks
When I click "Export" and select "HTML format"
And I choose "All bookmarks"
Then a file "bookmarks.html" should download
And it should be importable in Chrome/Firefox
```

---

### US-7.2: Import Bookmarks

**As a** user switching from another service  
**I want to** import my existing bookmarks  
**So that** I don't have to manually add them

**Priority**: P2 (Medium)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Import from HTML files
- [ ] Import from JSON files
- [ ] Detect and skip duplicates
- [ ] Preserve folder structure
- [ ] Show import progress
- [ ] Summary of imported bookmarks

---

### US-7.3: Bookmark Archive Preservation

**As a** user  
**I want to** have the full page content archived  
**So that** I can access it even if the original page is deleted or changed

**Priority**: P0 (Critical)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Full HTML content saved on bookmark creation
- [ ] Archive preserves text formatting
- [ ] Archive preserves embedded images
- [ ] User can view archived version
- [ ] "View original" and "View archive" options
- [ ] Archive stored permanently

---

## Epic 8: User Experience

### US-8.1: Dark Mode

**As a** user who works at night  
**I want to** switch to dark mode  
**So that** the interface is easier on my eyes

**Priority**: P2 (Medium)  
**Story Points**: 2  

**Acceptance Criteria**:
- [ ] Dark mode toggle in settings
- [ ] Dark mode applied to all pages
- [ ] Preference saved
- [ ] Respects system preference by default

---

### US-8.2: Keyboard Shortcuts

**As a** power user  
**I want to** use keyboard shortcuts  
**So that** I can navigate faster

**Priority**: P2 (Medium)  
**Story Points**: 3  

**Acceptance Criteria**:
- [ ] "/" to focus search
- [ ] "n" to create new bookmark
- [ ] Arrow keys to navigate bookmarks
- [ ] "Enter" to open bookmark
- [ ] "?" to show help with all shortcuts

---

## Epic 9: API & Integrations

### US-9.1: REST API for Bookmarks

**As a** developer  
**I want to** access bookmarks via REST API  
**So that** I can integrate with other tools

**Priority**: P1 (High)  
**Story Points**: 8  

**Acceptance Criteria**:
- [ ] Full CRUD operations on bookmarks
- [ ] API key authentication
- [ ] Rate limiting (1000 requests/hour)
- [ ] Search endpoint
- [ ] Webhook support for events
- [ ] Comprehensive API documentation

---

## Definition of Done

A user story is considered "Done" when:

- [ ] All acceptance criteria are met
- [ ] Code is reviewed and approved
- [ ] Unit tests written and passing (>80% coverage)
- [ ] Integration tests passing
- [ ] UI/UX reviewed and approved
- [ ] Documentation updated
- [ ] Deployed to staging environment
- [ ] Smoke tests passing on staging
- [ ] Product owner acceptance

---

## Related Documents

- [Product Features](./FEATURES.md)
- [Architecture](./ARCHITECTURE.md)
- [GitHub Issues Backlog](../../issues)
