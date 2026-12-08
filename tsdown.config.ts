import { defineConfig } from "tsdown"

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  dts: true,
  copy: ["src/cursor.css", "src/cursor.d.css.ts"],
  exports: {
    customExports: {
      "./cursor.css": {
        types: "./dist/cursor.d.css.ts",
        default: "./dist/cursor.css",
      },
    },
  },
  publint: true,
  attw: {
    profile: "esm-only",
  },
})
