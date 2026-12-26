import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import type { VitePWAOptions } from "vite-plugin-pwa";
import { VitePWA } from "vite-plugin-pwa";
import contentSplit from "./content-plugin";

const pwaOptions: Partial<VitePWAOptions> = {
  registerType: "autoUpdate",
  // Service worker is registered from main.ts after load/idle instead of
  // a render-blocking script injected into <head>.
  injectRegister: null,
  base: "/",
  includeAssets: ["favicon.svg", "favicon_light.ico", "favicon_dark.ico"],
  manifest: {
    name: "Renaldy Portofolio",
    short_name: "Renaldy Portofolio",
    theme_color: "#ffffff",
    icons: [
      {
        src: "pwa-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/pwa-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "pwa-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any maskable",
      },
    ],
  },
  workbox: {
    // Jangan precache seluruh isi konten (ratusan chunk MDX) saat install SW.
    // Chunk konten di-cache on-demand lewat runtimeCaching di bawah.
    maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
    globIgnores: ["content/**"],
    runtimeCaching: [
      {
        urlPattern: /\/content\/.*\.js$/,
        handler: "CacheFirst",
        options: {
          cacheName: "content-chunks-v1",
          expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
    ],
    // PDF sertifikat harus dilayani apa adanya — jangan dibungkus index.html
    // (SPA fallback), kalau tidak view langsung ke home dan download kosong.
    navigateFallbackDenylist: [/^\/sertifikat\//],
  },
};

// https://vite.dev/config/
export default defineConfig(() => ({
  base: "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [contentSplit(), tailwindcss(), svelte(), VitePWA(pwaOptions)].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        // Chunk konten per item dipisah di folder `content/` supaya tidak
        // ikut precache service worker dan tidak membebani load awal.
        chunkFileNames: (chunkInfo) =>
          chunkInfo.facadeModuleId?.includes("content-item/")
            ? "content/[name]-[hash].js"
            : "assets/[name]-[hash].js",
      },
    },
  },
}));
