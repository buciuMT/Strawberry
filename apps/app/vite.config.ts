import { icons } from "@strawberry/theme/icons";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  server: { port: 5173 },
  plugins: [
    devtools({
      eventBusConfig: { debug: false },
      enhancedLogs: { enabled: true },
    }),
    tsConfigPaths(),
    tanstackStart({ router: { routeToken: "layout" } }),
    nitro({ preset: "node" }),
    react(),
    icons(),
    tailwindcss(),
  ],
});
