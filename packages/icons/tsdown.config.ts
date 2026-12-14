import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/server.ts", "src/vite.ts", "src/cli.ts"],
  unbundle: true,
  format: ["esm", "cjs"],
  fixedExtension: false,
  dts: {
    generator: "tsc",
  },
  clean: true,
  sourcemap: true,
  copy: ["../../LICENSE"],
  deps: {
    neverBundle: ["react", "@puzzle-ui/core"],
  },
  suppressWarnings: [/MODULE_LEVEL_DIRECTIVE/],
});
