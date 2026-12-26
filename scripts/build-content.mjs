import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const contentRoot = path.join(root, "src", "content");
const outDir = path.join(root, ".content");
const cacheRoot = path.join(outDir, "cache");

const CACHE_VERSION = 3;
const force = process.argv.includes("--force");

const COLLECTIONS = [
  { key: "posts", dir: "blog" },
  { key: "portofolio", dir: "portfolio" },
  { key: "cheatsheet", dir: "cheatsheet" },
];

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function walkMdx(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMdx(full));
    else if (entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

function normalizeDate(value) {
  if (value == null) return undefined;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toISOString();
}

/**
 * MDX content in this repo occasionally uses JSX-only syntax:
 *  - `{/* comment *\/}` blocks
 *  - numeric JSX props like `width={600}` inside raw <img> tags
 * Normalize them for the plain markdown → HTML pipeline, skipping code fences.
 */
function preprocessMdx(body) {
  const lines = body.split("\n");
  const out = [];
  let inFence = false;
  let fenceChar = "";

  for (let line of lines) {
    const fence = line.match(/^\s*(```+|~~~+)/);
    if (fence) {
      const ch = fence[1][0];
      if (!inFence) {
        inFence = true;
        fenceChar = ch;
      } else if (ch === fenceChar) {
        inFence = false;
        fenceChar = "";
      }
      out.push(line);
      continue;
    }

    if (inFence) {
      out.push(line);
      continue;
    }

    line = line.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
    line = line.replace(/=\{(\d+)\}/g, '="$1"');
    out.push(line);
  }

  return out.join("\n");
}

function hastText(node) {
  if (!node) return "";
  if (node.type === "text") return node.value;
  if (Array.isArray(node.children)) {
    return node.children.map(hastText).join("");
  }
  return "";
}

/* ── Rehype plugins ──────────────────────────────────────────────────────── */

/** Collects a nested TOC (h1–h4) using the ids added by rehype-slug. */
function rehypeCollectToc() {
  return (tree, file) => {
    const toc = [];
    const stack = [{ items: toc, level: 0 }];

    visit(tree, "element", (node) => {
      const match = /^h([1-4])$/.exec(node.tagName);
      if (!match) return;

      const level = Number(match[1]);
      const title = hastText(node).trim();
      const id = node.properties?.id;
      if (!title || !id) return;

      const entry = { title, url: `#${id}`, items: [] };

      while (stack.length > 1 && stack[stack.length - 1].level >= level) {
        stack.pop();
      }
      stack[stack.length - 1].items.push(entry);
      stack.push({ items: entry.items, level });
    });

    file.data.toc = toc;
  };
}

/** Marks external links so they open in a new tab and can be styled. */
function rehypeExternalLinks() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "a") return;
      const href = node.properties?.href;
      if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return;

      node.properties.target = "_blank";
      node.properties.rel = "noopener noreferrer";
      const classes = Array.isArray(node.properties.className)
        ? node.properties.className
        : node.properties.className
          ? [node.properties.className]
          : [];
      node.properties.className = [...classes, "mdx-external"];
    });
  };
}

/** Wraps standalone markdown images in a <figure> with a caption. */
function rehypeFigureImages() {
  return (tree) => {
    visit(tree, "element", (node) => {
      if (node.tagName !== "p") return;

      const meaningful = (node.children || []).filter(
        (child) => !(child.type === "text" && !child.value.trim())
      );
      if (meaningful.length !== 1 || meaningful[0].tagName !== "img") return;

      const img = meaningful[0];
      const alt = img.properties?.alt;

      node.tagName = "figure";
      node.properties = { className: ["mdx-figure"] };
      node.children = [
        {
          type: "element",
          tagName: "div",
          properties: { className: ["mdx-figure-frame"] },
          children: [img],
        },
      ];

      if (alt) {
        node.children.push({
          type: "element",
          tagName: "figcaption",
          properties: { className: ["mdx-figcaption"] },
          children: [{ type: "text", value: String(alt) }],
        });
      }
    });
  };
}

/* ── Compiler ────────────────────────────────────────────────────────────── */

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypeCollectToc)
  .use(rehypePrettyCode, { theme: "dark-plus", keepBackground: false })
  .use(rehypeAutolinkHeadings, {
    behavior: "wrap",
    properties: {
      className: ["subheading-anchor"],
      ariaLabel: "Link to section",
    },
  })
  .use(rehypeExternalLinks)
  .use(rehypeFigureImages)
  .use(rehypeKatex)
  .use(rehypeStringify);

async function compileMdx(body) {
  const file = await processor.process({ value: preprocessMdx(body) });
  return { html: String(file), toc: file.data.toc ?? [] };
}

async function buildItem(collectionKey, file) {
  const raw = fs.readFileSync(file, "utf8");
  const stat = fs.statSync(file);
  const parsed = matter(raw);
  const data = parsed.data ?? {};

  const rel = toPosix(path.relative(contentRoot, file)).replace(/\.mdx$/, "");
  const slug = rel;
  const slugAsParams = slug.split("/").slice(1).join("/");

  const cacheFile = path.join(
    cacheRoot,
    collectionKey,
    `${slug.replace(/\//g, "__")}.json`
  );

  if (!force && fs.existsSync(cacheFile)) {
    try {
      const cached = JSON.parse(fs.readFileSync(cacheFile, "utf8"));
      if (
        cached.version === CACHE_VERSION &&
        cached.mtimeMs === stat.mtimeMs &&
        cached.size === stat.size &&
        cached.item
      ) {
        return cached.item;
      }
    } catch {
      // ignore corrupt cache
    }
  }

  const { html, toc } = await compileMdx(parsed.content);

  const base = {
    slug,
    slugAsParams,
    title: data.title,
    date: normalizeDate(data.date),
    created_at: normalizeDate(data.created_at),
    updated_at: normalizeDate(data.updated_at),
  };

  let item;
  if (collectionKey === "posts") {
    item = {
      ...base,
      updated_reason: data.updated_reason,
      status: data.status,
      excerpt: data.excerpt,
      readTime: data.readTime ?? "",
      published: data.published ?? true,
      tags: data.tags ?? [],
      image: data.image,
      toc,
      html,
    };
  } else if (collectionKey === "portofolio") {
    item = {
      ...base,
      excerpt: data.excerpt ?? "",
      image: data.image ?? "",
      updated_reason: data.updated_reason,
      status: data.status ?? "",
      tags: data.tags ?? [],
      toc,
      html,
    };
  } else {
    item = {
      ...base,
      description: data.description ?? "",
      status: data.status ?? "verified",
      version: data.version,
      order: data.order,
      tags: data.tags ?? [],
      toc,
      html,
    };
  }

  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(
    cacheFile,
    JSON.stringify({
      version: CACHE_VERSION,
      mtimeMs: stat.mtimeMs,
      size: stat.size,
      item,
    })
  );

  return item;
}

async function main() {
  const startedAt = Date.now();
  fs.mkdirSync(outDir, { recursive: true });

  const summary = [];

  for (const { key, dir } of COLLECTIONS) {
    const files = walkMdx(path.join(contentRoot, dir)).sort();
    const items = [];
    for (const file of files) {
      try {
        items.push(await buildItem(key, file));
      } catch (error) {
        console.error(`[content] Failed to compile ${file}`);
        throw error;
      }
    }
    items.sort((a, b) => a.slug.localeCompare(b.slug));

    fs.writeFileSync(
      path.join(outDir, `${key}.json`),
      JSON.stringify(items)
    );
    summary.push(`${key}: ${items.length}`);
  }

  const elapsed = ((Date.now() - startedAt) / 1000).toFixed(1);
  console.log(`[content] Built ${summary.join(", ")} in ${elapsed}s`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
