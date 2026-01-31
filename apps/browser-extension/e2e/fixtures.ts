import { test as base, chromium, type BrowserContext } from "@playwright/test";
import path from "node:path";

export const test = base.extend<{
  context: BrowserContext;
  extensionId: string;
}>({
  // 1. Definim contextul browserului cu extensia încărcată
  context: async ({}, use) => {
    // Calea către build-ul de producție (trebuie să existe!)
    const pathToExtension = path.join(import.meta.dirname, "../.output/chrome-mv3");

    const context = await chromium.launchPersistentContext("", {
      headless: false, // Extensiile nu merg în headless mode clasic (încă)
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
    });

    await use(context);
    await context.close();
  },

  // 2. Extragem ID-ul extensiei din Service Worker
  extensionId: async ({ context }, use) => {
    let [background] = context.serviceWorkers();
    if (!background) {
      background = await context.waitForEvent("serviceworker");
    }

    const extensionId = background.url().split("/")[2];
    await use(extensionId);
  },
});

export const expect = test.expect;
