import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts", "src/library/index.ts", "src/zod/index.ts"],
  unbundle: true,
  format: ["esm", "cjs"],
  fixedExtension: false,
  css: { inject: true },
  dts: {
    generator: "tsc",
  },
  clean: true,
  sourcemap: true,
  copy: ["../../LICENSE"],
  deps: {
    neverBundle: [
      "react",
      "@puzzle-ui/core",
      "@puzzle-ui/theme",
      "@puzzle-ui/icons",
      "@puzzle-ui/hooks",
      "@puzzle-ui/ui",
      "zod",
    ],
  },
  suppressWarnings: [/MODULE_LEVEL_DIRECTIVE/],
});
