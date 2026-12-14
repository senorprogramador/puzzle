import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  root: "src",
  format: ["esm", "cjs"],
  fixedExtension: false,
  dts: {
    generator: "tsc",
  },
  clean: true,
  sourcemap: true,
  copy: ["../../LICENSE"],
});
