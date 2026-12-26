# Renaldy Hidayat — Portfolio & Engineering Notes

Personal portfolio, technical blog, project case studies, and engineering cheat sheets — built with **Svelte 5**, **Vite**, and **Tailwind CSS**.

[![Live Site](https://img.shields.io/badge/live-renaldyhidayatt.my.id-1f1d19)](https://renaldyhidayatt.my.id)
[![Svelte](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

<p align="center">
  <img src="./images/preview.png" alt="Portfolio homepage preview" width="100%" />
</p>

## Overview

This repository powers [renaldyhidayatt.my.id](https://renaldyhidayatt.my.id) — a static personal site focused on backend systems, distributed messaging, observability, eBPF, and production case studies.

The site is a client-rendered SPA with hash routing, a pre-rendered homepage for fast first paint, and a build-time MDX content pipeline that compiles all articles, projects, and cheat sheets into per-item chunks loaded on demand.

## Features

- **Portfolio, blog & cheat sheets** — three MDX-driven collections with search, filters, tags, and related content.
- **MDX → HTML pipeline** — GFM tables, KaTeX math, Shiki syntax highlighting, auto-linked headings, figure captions, nested table of contents, and external link handling.
- **Content splitting** — metadata is bundled once; each document's full HTML is emitted as its own chunk and fetched only when opened.
- **Pre-rendered homepage** — static hero markup is injected at build time, then the SPA hydrates on first interaction.
- **PWA** — installable with an auto-updating service worker and on-demand caching for content chunks.
- **Themes** — light/dark mode with no-flash initialization and persisted preference.
- **Extras** — reading progress, scroll progress, certificates viewer, stats page, and `svelte-check` type checking.

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Svelte 5, TypeScript, Vite 7 |
| Styling | Tailwind CSS 4, `tw-animate-css` |
| Content | `unified` / `remark` / `rehype`, `gray-matter`, Shiki, KaTeX |
| Icons | `@lucide/svelte` |
| PWA | `vite-plugin-pwa` (Workbox) |
| Routing | Custom hash router (`src/lib/router.svelte.ts`) |

## Pages & Routes

| Route | Page |
| --- | --- |
| `/#/` | Home |
| `/#/about` | About & profile |
| `/#/blog` | Blog index |
| `/#/blog/:slug` | Blog post |
| `/#/portfolio` | Portfolio index |
| `/#/portfolio/:slug` | Project case study |
| `/#/cheatsheet` | Cheat sheet index |
| `/#/cheatsheet/:slug` | Cheat sheet document |
| `/#/sertifikat` | Certificates |
| `/#/sertifikat/:slug` | Certificate detail |
| `/#/stats` | Site stats |

## Project Structure

```text
.
├── content-plugin.ts          # Virtual modules for content splitting
├── scripts/
│   ├── build-content.mjs      # Compiles MDX into .content/*.json
│   └── prerender.mjs          # Injects static homepage markup into dist/
├── src/
│   ├── components/            # UI components (cards, nav, TOC, MDX renderer, …)
│   ├── content/
│   │   ├── blog/              # Blog posts (*.mdx)
│   │   ├── portfolio/         # Project case studies (*.mdx)
│   │   └── cheatsheet/        # Cheat sheets (*.mdx, incl. languages/)
│   ├── data/                  # Profile, home, and certificate data
│   ├── lib/                   # Router, theme, prerender helpers
│   ├── pages/                 # Route-level Svelte pages
│   ├── utils/                 # Content selectors & MDX helpers
│   ├── App.svelte             # Route resolver
│   ├── entry-server.ts        # SSR entry used for homepage prerender
│   └── main.ts                # Client bootstrap + SW registration
├── public/                    # Static assets (images, fonts, certificates, CNAME)
├── vite.config.ts             # Client build, content plugin, PWA config
├── vite.ssr.config.ts         # SSR build used by prerender
└── .github/workflows/         # CI: build + deploy to GitHub Pages
```

## Getting Started

**Prerequisites:** Node.js 20+ and npm.

```bash
# Install dependencies
npm install

# Start the dev server (builds content first, serves on http://localhost:8080)
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Compile content, then start Vite dev server on port `8080`. Watches MDX changes and rebuilds automatically. |
| `npm run content` | Compile MDX content into `.content/*.json`. Pass `-- --force` to bypass the cache. |
| `npm run build` | Full production build: content → client bundle → SSR bundle → prerender homepage into `dist/`. |
| `npm run build:dev` | Content compile + development-mode client build. |
| `npm run preview` | Serve the production build from `dist/`. |
| `npm run check` | Run `svelte-check` with the project `tsconfig.json`. |

## Writing Content

Add `.mdx` files under `src/content/blog`, `src/content/portfolio`, or `src/content/cheatsheet`. The file path (minus `.mdx`) becomes the slug; nested folders are supported (e.g. `cheatsheet/languages/go-stdlib.mdx` → `/cheatsheet/languages/go-stdlib`).

Frontmatter fields:

**Blog** (`src/content/blog`)

```yaml
---
title: "Post title"
excerpt: "Short summary shown on cards."
date: "2026-02-14"
created_at: "2026-02-14"
updated_at: "2026-02-14"
updated_reason: "Optional note about the update."
status: "published"
readTime: "10 min read"
published: true
tags: ["golang", "kafka"]
image: "/blog/cover.png"
---
```

**Portfolio** (`src/content/portfolio`)

```yaml
---
title: "Project title"
excerpt: "One-line project summary."
date: "2026-02-14"
created_at: "2026-02-14"
updated_at: "2026-02-14"
status: "completed" # e.g. completed / in-progress
tags: ["golang", "grpc", "kubernetes"]
image: "/portofolio/project/cover.png"
---
```

**Cheat sheet** (`src/content/cheatsheet`)

```yaml
---
title: "Docker — Cheat Sheet"
description: "Short description of what the sheet covers."
date: "2026-10-21"
status: "verified"
version: "Docker 24+ · Compose v2"
order: 5
tags: ["docker", "devops"]
---
```

Notes:

- Images and other static assets go in `public/` and are referenced with root-relative paths (e.g. `/portofolio/...`).
- `tags` are used for related-cheat-sheet matching.
- Content compiles incrementally into `.content/` with a cache; delete `.content/` or run `npm run content -- --force` to rebuild everything.

### How the content pipeline works

1. **`scripts/build-content.mjs`** walks each collection, parses frontmatter with `gray-matter`, and compiles the MDX body through `remark`/`rehype` (GFM, math, Shiki via `rehype-pretty-code`, slugs, autolinks, figures, KaTeX). It writes `.content/{posts,portofolio,cheatsheet}.json` plus per-file cache entries.
2. **`content-plugin.ts`** exposes three virtual modules to Vite:
   - `virtual:content-meta` — lightweight metadata (no HTML/TOC), bundled into the app.
   - `virtual:content-loaders` — dynamic import map keyed by slug.
   - `virtual:content-item/<collection>/<index>` — one document's full HTML + TOC, emitted under `content/` as its own chunk.
3. **`scripts/prerender.mjs`** renders the homepage via `entry-server.ts` and injects the static markup into `dist/index.html`, then removes the temporary `.prerender/` bundle.

## Deployment

- **GitHub Pages** — pushing to `main` runs `.github/workflows/deploy.yml`: installs with `npm ci` on Node 20, runs `npm run build`, and publishes `dist/`.
- **Custom domain** — configured via `public/CNAME` (`renaldyhidayatt.my.id`).
- The output in `dist/` is a fully static site and can be hosted on any static host.
