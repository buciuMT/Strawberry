import { defineConfig } from "wxt";
import tailwindcss from "@tailwindcss/vite";
import { icons } from "@strawberry/theme/icons";
import path from "node:path";

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ["@wxt-dev/module-react"],
  manifest: {
    icons: {
      16: "/icon/icon16.png",
      32: "/icon/icon32.png",
      48: "/icon/icon48.png",
      128: "/icon/icon128.png",
    },
    action: {
      default_icon: {
        16: "/icon/icon16.png",
        32: "/icon/icon32.png",
        48: "/icon/icon48.png",
        128: "/icon/icon128.png",
      },
      // ...
    },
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
          "node_modules/single-file-core/single-file.js",
        ),
      },
    },
  }),
});
