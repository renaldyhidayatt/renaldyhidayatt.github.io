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
    name: "Renaldy Hidayat — Portfolio",
    short_name: "Renaldy Hidayat",
    description:
      "Portfolio and engineering notes by Renaldy Hidayat — backend systems, distributed messaging, observability, eBPF, and production case studies.",
    start_url: "/",
    display: "standalone",
    background_color: "#14161f",
    theme_color: "#1f1d19",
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
    shortcuts: [
      {
        name: "Blog",
        url: "/blog",
        description: "Technical notes and case studies",
      },
      {
        name: "Portfolio",
        url: "/portfolio",
        description: "Backend and systems projects",
      },
      {
        name: "Cheatsheets",
        url: "/cheatsheet",
        description: "Practical engineering cheatsheets",
      },
    ],
  },
  workbox: {
    // Jangan precache seluruh isi konten (ratusan chunk MDX) saat install SW.
    // Chunk konten di-cache on-demand lewat runtimeCaching di bawah.
    maximumFileSizeToCacheInBytes: 20 * 1024 * 1024,
    globPatterns: [
      "**/*.{js,css,ico,woff2,webmanifest}",
      "index.html",
      "og-image.png",
      "pwa-*.png",
    ],
    globIgnores: ["content/**"],
    // Navigations are served by the network so each prerendered route keeps
    // its own HTML + metadata; visited pages are cached for offline fallback.
    navigateFallback: null,
    runtimeCaching: [
      {
        urlPattern: ({ request }) => request.mode === "navigate",
        handler: "NetworkFirst",
        options: {
          cacheName: "pages-v1",
          networkTimeoutSeconds: 3,
          expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 7 },
        },
      },
      {
        urlPattern: /\/content\/.*\.js$/,
        handler: "StaleWhileRevalidate",
        options: {
          cacheName: "content-chunks-v1",
          expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
      {
        urlPattern: /\/portfolio\/remote\/.*\.webp$/,
        handler: "CacheFirst",
        options: {
          cacheName: "remote-images-v1",
          expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
        },
      },
    ],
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
