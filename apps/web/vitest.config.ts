import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/tests/setup.ts",
    cache: "shared",
    coverage: {
      provider: "v8",
    },
  },
  resolve: {
    alias: {
      "@": "/src",
    },
  },
});
