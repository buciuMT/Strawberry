import { test as base, chromium, type BrowserContext } from "@playwright/test";
import path from "path";
import fs from "fs";

export const test = base.extend<{
  context: BrowserContext;
  extensionId: string;
}>({
  context: async ({}, use) => {
    const pathToExtension = path.join(import.meta.dirname, "../.output/chrome-mv3");
    const authFile = path.join(import.meta.dirname, ".auth/user.json");

    const context = await chromium.launchPersistentContext("", {
      headless: false,
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
    });

    // 1. INJECTĂM COOKIE-URILE
    if (fs.existsSync(authFile)) {
      const authState = JSON.parse(fs.readFileSync(authFile, "utf-8"));
      if (authState.cookies) {
        await context.addCookies(authState.cookies);
      }
    }

    await use(context);
    await context.close();
  },

  extensionId: async ({ context }, use) => {
    // ... (restul rămâne neschimbat)
    let [background] = context.serviceWorkers();
    if (!background) {
      background = await context.waitForEvent("serviceworker");
    }
    const extensionId = background.url().split("/")[2];
    await use(extensionId);
  },
});

export const expect = test.expect;
