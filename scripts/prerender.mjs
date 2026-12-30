import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.resolve(root, process.argv[2] ?? "dist");
const ssrDir = path.resolve(root, process.argv[3] ?? ".prerender");
const SITE_URL = "https://renaldyhidayatt.my.id";

process.env.NODE_ENV = "production";

const serverEntry = path.join(ssrDir, "entry-server.js");

if (!fs.existsSync(serverEntry)) {
  throw new Error(`[prerender] Missing SSR entry: ${serverEntry}`);
}

const { render, listRoutes } = await import(pathToFileURL(serverEntry).href);

const indexPath = path.join(distDir, "index.html");
if (!fs.existsSync(indexPath)) {
  throw new Error(`[prerender] Missing built index.html at ${indexPath}`);
}

const template = fs.readFileSync(indexPath, "utf8");
const rootMarker = '<div id="root"></div>';
const headPattern = /<!--head-meta-start-->[\s\S]*?<!--head-meta-end-->/;

if (!template.includes(rootMarker)) {
  throw new Error(
    `[prerender] Could not find ${rootMarker} in ${indexPath}; aborting to avoid a broken build.`
  );
}
if (!headPattern.test(template)) {
  throw new Error(
    `[prerender] Could not find head meta markers in ${indexPath}; aborting to avoid a broken build.`
  );
}

function injectPage({ body, head }) {
  return template
    .replace(headPattern, () => `<!--head-meta-start-->\n  ${head}\n  <!--head-meta-end-->`)
    .replace(rootMarker, () => `<div id="root" data-prerendered="true">${body}</div>`);
}

const routes = listRoutes();
let totalBytes = 0;

for (const route of routes) {
  const { body, head } = await render(route.path);
  const html = injectPage({ body, head });
  totalBytes += html.length;

  const target =
    route.path === "/"
      ? indexPath
      : path.join(distDir, route.path.replace(/^\//, ""), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, "utf8");
}

// SPA fallback for unknown routes (GitHub Pages serves 404.html with status 404).
const notFound = await render("/404");
fs.writeFileSync(path.join(distDir, "404.html"), injectPage(notFound), "utf8");

/* ── sitemap.xml ─────────────────────────────────────────────────────────── */

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const sitemapUrls = routes
  .map((route) => {
    const loc = `${SITE_URL}${route.path === "/" ? "/" : route.path}`;
    const lastmod = route.lastmod ? String(route.lastmod).slice(0, 10) : "";
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>${
      lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ""
    }\n  </url>`;
  })
  .join("\n");

fs.writeFileSync(
  path.join(distDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`,
  "utf8"
);

/* ── rss.xml ─────────────────────────────────────────────────────────────── */

const postsFile = path.join(root, ".content", "posts.json");
if (fs.existsSync(postsFile)) {
  const posts = JSON.parse(fs.readFileSync(postsFile, "utf8"))
    .filter((post) => post.published !== false)
    .sort(
      (a, b) =>
        new Date(b.updated_at ?? b.date).getTime() -
        new Date(a.updated_at ?? a.date).getTime()
    );

  const items = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slugAsParams}`;
      const date = new Date(post.updated_at ?? post.date);
      const pubDate = Number.isNaN(date.getTime()) ? "" : date.toUTCString();
      const categories = (post.tags ?? [])
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join("\n");
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        pubDate ? `      <pubDate>${pubDate}</pubDate>` : "",
        `      <description>${escapeXml(post.excerpt ?? "")}</description>`,
        categories,
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const lastBuild = posts[0] ? new Date(posts[0].updated_at ?? posts[0].date) : new Date();
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Renaldy Hidayat — Blog</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Technical notes and case studies on backend systems, distributed messaging, databases, and observability.</description>
    <language>en</language>
    <lastBuildDate>${Number.isNaN(lastBuild.getTime()) ? new Date().toUTCString() : lastBuild.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  fs.writeFileSync(path.join(distDir, "rss.xml"), rss, "utf8");
}

fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `[prerender] Rendered ${routes.length} routes (${(totalBytes / 1024).toFixed(1)} KiB) + 404.html, sitemap.xml, rss.xml`
);
