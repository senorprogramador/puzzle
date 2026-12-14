import { defineConfig } from "vite";

export default defineConfig({
  build: {
    manifest: true,
    outDir: "dist/client",
    rolldownOptions: {
      onLog(level, log, defaultHandler) {
        if (
          level === "warn" &&
          log.code === "MODULE_LEVEL_DIRECTIVE" &&
          log.id?.includes("react-router/dist/development/index.mjs")
        ) {
          return;
        }

        defaultHandler(level, log);
      },
    },
  },
});
