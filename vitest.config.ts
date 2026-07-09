import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      // Barrel file with re-exports only; contains no executable logic.
      exclude: ["src/index.ts"],
    },
  },
});
