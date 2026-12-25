import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import contentSplit from "./content-plugin";

/**
 * SSR build used only to prerender the static home page markup.
 * Run from scripts/prerender.mjs (after the normal client build).
 */
export default defineConfig({
  publicDir: false,
  plugins: [contentSplit(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "#velite": path.resolve(__dirname, ".velite"),
    },
  },
  build: {
    ssr: "src/entry-server.tsx",
    outDir: ".prerender",
    emptyOutDir: true,
    target: "node18",
  },
});
