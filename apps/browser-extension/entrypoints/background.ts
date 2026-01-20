import { browser } from "wxt/browser";
import { isAuthenticated, sessionToken } from "../utils/storage";

const COOKIE_NAME = "better-auth.session_token";
// TODO: Replace with actual production domain when deployed
const AUTH_DOMAINS = ["http://localhost:5173", "https://strawberry.app"];

// biome-ignore lint/style/noDefaultExport: Background scripts use default export
export default defineBackground(() => {
  // Sync auth state on startup
  syncAuthState();

  // Listen for cookie changes
  browser.cookies.onChanged.addListener((changeInfo) => {
    if (changeInfo.cookie.name === COOKIE_NAME) {
      if (changeInfo.removed) {
        handleLogout();
      } else {
        handleLogin(changeInfo.cookie.value);
      }
    }
  });

  // Setup Context Menus
  browser.runtime.onInstalled.addListener(() => {
    browser.contextMenus.create({
      id: "save-to-strawberry",
      title: "Save to Strawberry",
      contexts: ["page", "link", "selection"],
    });
  });

  // Handle Context Menu Clicks
  browser.contextMenus.onClicked.addListener(async (info, tab) => {
    if (info.menuItemId === "save-to-strawberry" && tab?.id) {
      // Logic to trigger save in the content script or directly via API
      console.log("Context menu clicked", info);
      // TODO: Implement actual save logic
    }
  });
});

async function syncAuthState() {
  try {
    // Check all domains
    for (const url of AUTH_DOMAINS) {
      const cookie = await browser.cookies.get({ url, name: COOKIE_NAME });
      if (cookie) {
        await handleLogin(cookie.value);
        return;
      }
    }
    // If no cookie is found on any domain, clear the extension storage
    await handleLogout();
  } catch (err) {
    console.error("Failed to sync auth state:", err);
  }
}

async function handleLogin(token: string) {
  await Promise.all([
    isAuthenticated.setValue(true),
    sessionToken.setValue(token),
  ]);
  console.log("Strawberry: User authenticated");
}

async function handleLogout() {
  await Promise.all([
    isAuthenticated.removeValue(),
    sessionToken.removeValue(),
  ]);
  console.log("Strawberry: User logged out");
}
