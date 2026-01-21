/** biome-ignore-all lint/style/noDefaultExport: it's a config file */
import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "http://localhost:8080/openapi.json",
  // "https://raw.githubusercontent.com/anomalyco/opencode/c545fa2a289518fda35be66d1c81936a54962702/packages/sdk/openapi.json",
  output: "src/gen",
  plugins: [
    {
      name: "@hey-api/typescript",
      exportFromIndex: true,
    },
    {
      name: "@hey-api/sdk",
      operations: {
        strategy: "single",
        containerName: "StrawberryClient",
        methods: "instance",
      },
      exportFromIndex: true,
      auth: true,
      paramsStructure: "flat",
      validator: true,
    },
    {
      name: "@hey-api/client-fetch",
      exportFromIndex: true,
      baseUrl: "http://localhost:8080",
    },
    {
      name: "valibot",
      exportFromIndex: true,
    },
    // {
    //   name: "@tanstack/react-query",
    //   exportFromIndex: true,
    // },
  ],
});
