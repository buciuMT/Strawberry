// vitest.config.ts
import path from "node:path";
import { defineConfig } from "vitest/config";
import { WxtVitest } from "wxt/testing/vitest-plugin";

export default defineConfig({
  plugins: [WxtVitest()],
  test: {
    environment: "jsdom",
    mockReset: true,
    exclude: [
      "**/node_modules/**",
      "**/dist/**",
      "**/e2e/**", // Ignoră folderul de Playwright
      "**/.{idea,git,cache,output,temp}/**",
    ],
    alias: {
      "@strawberry/api-sdk": path.resolve(__dirname, "../../packages/api-sdk/src"),
    },
  },
});
