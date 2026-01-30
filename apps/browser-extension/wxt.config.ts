import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";
import { icons } from "@strawberry/theme/icons";
import path from "node:path";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  manifest: {
    permissions: [
      "cookies",
      "storage",
      "contextMenus",
      "tabs",
      "activeTab",
      "desktopCapture",
      "scripting",
      "pageCapture",
      "unlimitedStorage",
    ],
    host_permissions: [
      "*://localhost/*",
      "*://*.strawberry.app/*",
      "<all_urls>",
      "http://localhost/*",
    ],
  },
  vite: () => ({
    plugins: [tailwindcss(), icons()],
    resolve: {
      alias: {
        "single-file-core": path.resolve(
          __dirname,
          "node_modules/single-file-core/single-file.js"
        ),
      },
    },
  }),
});