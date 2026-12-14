import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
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
    neverBundle: [
      "@puzzle-ui/storage",
      "@puzzle-ui/session",
      "@simplewebauthn/server",
    ],
  },
});
