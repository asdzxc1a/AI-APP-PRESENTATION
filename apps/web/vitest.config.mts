import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.resolve(currentDir, "../..");

export default defineConfig({
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "react"
  },
  resolve: {
    alias: {
      "@cook-clone/contracts": path.resolve(workspaceRoot, "packages/contracts/src/index.ts"),
      "@cook-clone/parity-spec": path.resolve(workspaceRoot, "packages/parity-spec/src/index.ts"),
      "@cook-clone/prompts": path.resolve(workspaceRoot, "packages/prompts/src/index.ts"),
      "@cook-clone/ui": path.resolve(workspaceRoot, "packages/ui/src/index.ts"),
      "@cook-clone/workflows": path.resolve(workspaceRoot, "packages/workflows/src/index.ts")
    }
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"]
  }
});
