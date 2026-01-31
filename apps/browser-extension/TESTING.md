# Browser Extension Testing Plan

This document outlines the strategy for testing the Strawberry browser extension. We use **Vitest** as our primary test runner, leveraging `wxt/testing` for browser API compatibility.

## 🛠 Tech Stack
- **Runner:** [Vitest](https://vitest.dev/)
- **Environment:** `jsdom` (via `vitest.config.ts`)
- **Plugin:** `wxt/testing` (provides mocks for `browser.*` and `import { storage } from "#imports"`)
- **UI Testing:** `@testing-library/react`

---

## 🧪 Testing Phases

### 🟢 Phase 1: Unit Testing (Pure Logic & Utils)
**Focus:** Helper functions and data transformation.
- **`utils/url.ts`**: (✅ Completed) Normalization and validation.
- **`utils/api-client.ts`**: Test client creation, token handling, and error states.

### 🟡 Phase 2: React Hooks & UI
**Focus:** Ensuring the UI reacts correctly to state and storage changes.
- **`utils/use-bookmark-status.ts`**:
    - Test initial state.
    - Test reaction to background storage updates (simulated via `wxt/testing` storage mocks).
- **`entrypoints/popup/App.tsx`**:
    - **Logged Out State:** Verify login CTA is shown.
    - **Logged In State:** Verify "Save" button and current page status are displayed.
- **Shared UI Components**: Test components imported from `@strawberry/ui` within the extension context.

### 🔴 Phase 3: Integration & Service Logic
**Focus:** The core flow: Capture -> Upload -> Notify.
- **`services/capture.ts` (Refactoring Required)**:
    - Move logic from `background.ts` to a testable service.
    - Mock `fetch` to simulate S3 uploads and API responses.
    - Verify the status transition flow: `idle` -> `saving` -> `saved` (or `error`).
- **Content Script Logic**:
    - Verify that messages from background trigger `single-file-core`.
    - Ensure extracted content is correctly formatted before being sent back.

---

## 📋 Implementation Task List

1. [ ] **Mock WXT Storage**: Establish a pattern for resetting and seeding `storage` in tests.
2. [ ] **Unit Test `useBookmarkStatus`**: Critical for UI feedback.
3. [ ] **Refactor Background Service**: Extract `uploadCapturedContent` into `apps/browser-extension/utils/capture-service.ts`.
4. [ ] **Integration Test for Capture Flow**: Test the new service with mocked API/S3.
5. [ ] **Popup UI Tests**: Basic smoke tests for login/authenticated views.

---

## 🚀 How to Run Tests
Tests are executed from the package root:
```bash
cd apps/browser-extension
pnpm test
```
