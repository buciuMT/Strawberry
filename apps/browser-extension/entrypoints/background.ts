import { browser } from "wxt/browser";
import { isAuthenticated, sessionToken } from "../utils/storage";
import { AUTH_DOMAINS, COOKIE_NAME } from "../utils/api-client";
import { uploadCapturedContent } from "../services/capture";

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

  // Handle Messages
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (typeof message === "object" && message !== null) {
      // Mesajele single-file au de obicei proprietatea 'method' sau 'action'
      // ex: { method: "singlefile.frameTree.initResponse", ... }
      if (
        (message.method &&
          typeof message.method === "string" &&
          message.method.startsWith("singlefile.")) ||
        (message.action &&
          typeof message.action === "string" &&
          message.action.startsWith("singlefile."))
      ) {
        return false; // Return false explicit pentru a nu bloca portul
      }
    }

    console.log("Background received message:", message, "from sender:", sender);

    if (message.type === "UPLOAD_CONTENT") {
      console.log("Background: Received content to upload", message.payload?.title);
      uploadCapturedContent(message.payload)
        .then(() => {
          console.log("Background: Upload successful");
          sendResponse({ success: true });
        })
        .catch((err) => {
          console.error("Background: Upload failed:", err);
          sendResponse({ success: false, error: err.message });
        });
      return true; // Keep message channel open for async response
    }
  });
});

async function syncAuthState() {
  try {
    // Check all domains
    for (const url of AUTH_DOMAINS) {
      const cookie = await browser.cookies.get({ url, name: COOKIE_NAME });
      console.log(cookie);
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
  await Promise.all([isAuthenticated.setValue(true), sessionToken.setValue(token)]);
  console.log("Strawberry: User authenticated");
}

async function handleLogout() {
  await Promise.all([isAuthenticated.removeValue(), sessionToken.removeValue()]);
  console.log("Strawberry: User logged out");
}
