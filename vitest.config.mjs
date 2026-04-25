import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  test: {
    environment: "node",
    environmentMatchGlobs: [
      ["**/*.dom.test.{js,mjs,jsx}", "happy-dom"],
    ],
    include: ["src/**/*.test.{js,mjs,jsx}", "tests/**/*.test.{js,mjs,jsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: ["src/lib/**", "src/app/api/**"],
      exclude: ["**/*.test.*"],
    },
  },
});
