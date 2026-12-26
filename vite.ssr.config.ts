import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import contentSplit from "./content-plugin";

/**
 * SSR build used only to prerender the static home page markup.
 * Run from scripts/prerender.mjs (after the normal client build).
 */
export default defineConfig({
  publicDir: false,
  plugins: [contentSplit(), tailwindcss(), svelte()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    noExternal: ["@lucide/svelte"],
  },
  build: {
    ssr: "src/entry-server.ts",
    outDir: ".prerender",
    emptyOutDir: true,
    target: "node18",
  },
});
