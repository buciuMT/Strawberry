import { browser } from "wxt/browser";
import { isAuthenticated, sessionToken } from "../utils/storage";
import { createStrawberryClient } from "@strawberry/api-sdk";
import type { PageData } from "./content";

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

  // Handle Messages
  browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
    console.log("Background received message:", message, "from sender:", sender);
    if (message.type === "EXECUTE_SNAPSHOT" && sender.tab?.id) {
      console.log("Background: Saving page as MHTML for tab:", sender.tab.id);
      savePageAsMHTML(sender.tab.id)
        .then((mhtmlDataUrl) => {
          console.log("Background: MHTML success, data length:", mhtmlDataUrl.length);
          sendResponse({ mhtmlDataUrl });
        })
        .catch((err) => {
          console.error("Background: Page capture failed:", err);
          sendResponse({ error: err.message });
        });
      return true; // Keep message channel open for async response
    }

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

async function uploadCapturedContent(payload: {
  pageData: PageData;
  url: string;
  title?: string;
}) {
  const { pageData, url, title } = payload;

  const client = await createApiClient();

  console.log(`Requesting presigned URL for: ${title || url}...`);
  const { data: presignedData, error: presignedError } =
    await client.v1.bookmark.createPresigned({
      createBookmarkRequest: {
        bookmark_url: url,
        extension: "html",
      },
    });

  if (presignedError || !presignedData) {
    throw new Error(`Failed to get presigned URL: ${presignedError?.toString()}`);
  }

  console.log("Uploading content to:", presignedData.upload_url);
  const uploadResponse = await fetch(presignedData.upload_url, {
    method: "PUT",
    body: pageData.content,
  });

  if (!uploadResponse.ok) {
    throw new Error(`Failed to upload to S3: ${uploadResponse.statusText}`);
  }
}

async function savePageAsMHTML(tabId: number): Promise<string> {
  return new Promise((resolve, reject) => {
    // @ts-expect-error - pageCapture might not be fully typed in wxt/browser
    browser.pageCapture.saveAsMHTML({ tabId }, async (blob: Blob) => {
      if (browser.runtime.lastError) {
        return reject(new Error(browser.runtime.lastError.message));
      }
      if (!blob) {
        return reject(new Error("Failed to capture page: No blob returned"));
      }

      // Convert Blob to Data URL to send it back via messaging
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(reader.result as string);
      };
      reader.onerror = () => {
        reject(new Error("Failed to read MHTML blob"));
      };
      reader.readAsDataURL(blob);
    });
  });
}

async function createApiClient() {
  const token = await sessionToken.getValue();
  if (!token) {
    throw new Error("No session token found");
  }

  const session = await authClient.getSession();

  if (!session?.data) {
    throw new Error("User is not authenticated");
  }

  const jwtToken = await getJwtToken(token);
  console.log(jwtToken);

  if (!jwtToken) {
    throw new Error("Failed to retrieve JWT token");
  }

  return createStrawberryClient({
    baseUrl: "http://localhost:8080",
    auth: jwtToken,
  });
}

async function getJwtToken(sessionToken: string): Promise<string | null> {
  try {
    for (const domain of AUTH_DOMAINS) {
      const response = await fetch(`${domain}/api/auth/token`, {
        method: "GET",
        headers: {
          Cookie: `${COOKIE_NAME}=${sessionToken}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        return data.token;
      }
    }
  } catch (err) {
    console.error("Failed to fetch JWT token:", err);
  }
  return null;
}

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
  await Promise.all([isAuthenticated.setValue(true), sessionToken.setValue(token)]);
  console.log("Strawberry: User authenticated");
}

async function handleLogout() {
  await Promise.all([isAuthenticated.removeValue(), sessionToken.removeValue()]);
  console.log("Strawberry: User logged out");
}
