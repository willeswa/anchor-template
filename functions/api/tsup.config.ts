import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/server.ts"],
  format: ["esm"],
  target: "node22",
  outDir: "dist",
  sourcemap: true,
  clean: true,
  minify: false,
  splitting: false,
  bundle: true,
  shims: false,
  noExternal: [/^@anchor\//],
  tsconfig: "tsconfig.json",
});
