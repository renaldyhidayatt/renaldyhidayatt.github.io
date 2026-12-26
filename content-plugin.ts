import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import type { Plugin, ViteDevServer } from "vite";

/**
 * Content split plugin
 * --------------------
 * `.content` JSON bundles every item's compiled MDX HTML into one huge file.
 * Importing that from the app would ship the whole knowledge base on every
 * page load.
 *
 * This plugin exposes two kinds of virtual modules instead:
 *
 *  - `virtual:content-meta`    → lightweight metadata (no `html`, no `toc`)
 *  - `virtual:content-loaders` → per-item dynamic imports
 *  - `virtual:content-item/…`  → a single full item (html + toc), emitted as
 *                                its own chunk and fetched only when a detail
 *                                page is opened.
 */

const COLLECTIONS = [
  { key: "posts", exportName: "postsMeta", loaderName: "postLoaders" },
  { key: "portofolio", exportName: "portofolioMeta", loaderName: "portofolioLoaders" },
  { key: "cheatsheet", exportName: "cheatsheetMeta", loaderName: "cheatsheetLoaders" },
] as const;

type CollectionKey = (typeof COLLECTIONS)[number]["key"];

const META_ID = "virtual:content-meta";
const LOADERS_ID = "virtual:content-loaders";
const ITEM_PREFIX = "virtual:content-item/";

const RESOLVED_META_ID = `\0${META_ID}`;
const RESOLVED_LOADERS_ID = `\0${LOADERS_ID}`;
const RESOLVED_ITEM_PREFIX = `\0${ITEM_PREFIX}`;

const CONTENT_DIR = ".content";

type ContentRecord = Record<string, unknown>;

function readCollection(root: string, key: CollectionKey): ContentRecord[] {
  const file = path.join(root, CONTENT_DIR, `${key}.json`);
  if (!fs.existsSync(file)) {
    throw new Error(
      `[content-split] Missing ${file}. Run "node scripts/build-content.mjs" first.`
    );
  }
  return JSON.parse(fs.readFileSync(file, "utf8")) as ContentRecord[];
}

export default function contentSplit(): Plugin {
  let root = process.cwd();

  const getCollection = (key: CollectionKey) => readCollection(root, key);

  const invalidateVirtualModules = (server: ViteDevServer) => {
    for (const mod of server.moduleGraph.idToModuleMap.values()) {
      if (mod.id && mod.id.includes("virtual:content-")) {
        server.moduleGraph.invalidateModule(mod);
      }
    }
    server.ws.send({ type: "full-reload" });
  };

  return {
    name: "content-split",
    enforce: "pre",

    configResolved(config) {
      root = config.root;
    },

    configureServer(server) {
      const contentOutDir = path.resolve(root, CONTENT_DIR);
      const sourceContentDir = path.resolve(root, "src", "content");
      server.watcher.add(contentOutDir);
      server.watcher.add(sourceContentDir);

      let rebuilding = false;
      let pending = false;

      const rebuild = () => {
        if (rebuilding) {
          pending = true;
          return;
        }
        rebuilding = true;
        execFile(
          process.execPath,
          [path.resolve(root, "scripts", "build-content.mjs")],
          { cwd: root },
          (error) => {
            rebuilding = false;
            if (error) {
              console.error("[content-split] Rebuild failed:", error.message);
            }
            if (pending) {
              pending = false;
              rebuild();
            }
          }
        );
      };

      server.watcher.on("change", (file) => {
        if (file.startsWith(sourceContentDir) && file.endsWith(".mdx")) {
          rebuild();
          return;
        }
        if (file.startsWith(contentOutDir) && file.endsWith(".json")) {
          invalidateVirtualModules(server);
        }
      });

      server.watcher.on("add", (file) => {
        if (file.startsWith(sourceContentDir) && file.endsWith(".mdx")) {
          rebuild();
        }
      });
    },

    resolveId(id) {
      if (id === META_ID) return RESOLVED_META_ID;
      if (id === LOADERS_ID) return RESOLVED_LOADERS_ID;
      if (id.startsWith(ITEM_PREFIX)) return `\0${id}`;
      return null;
    },

    load(id) {
      if (id === RESOLVED_META_ID) {
        const blocks = COLLECTIONS.map(({ key, exportName }) => {
          const items = getCollection(key);
          const meta = items.map(({ html: _html, toc: _toc, ...rest }) => rest);
          return `export const ${exportName} = ${JSON.stringify(meta)};`;
        });
        return blocks.join("\n");
      }

      if (id === RESOLVED_LOADERS_ID) {
        const blocks = COLLECTIONS.map(({ key, loaderName }) => {
          const items = getCollection(key);
          const entries = items.map((item, index) => {
            const slug = String(item.slugAsParams ?? item.slug);
            return `${JSON.stringify(slug)}: () => import(${JSON.stringify(
              `${ITEM_PREFIX}${key}/${index}`
            )})`;
          });
          return `export const ${loaderName} = {\n${entries.join(",\n")}\n};`;
        });
        return blocks.join("\n");
      }

      if (id.startsWith(RESOLVED_ITEM_PREFIX)) {
        const rest = id.slice(RESOLVED_ITEM_PREFIX.length);
        const slash = rest.indexOf("/");
        const key = rest.slice(0, slash) as CollectionKey;
        const index = Number(rest.slice(slash + 1));

        if (!COLLECTIONS.some((collection) => collection.key === key)) {
          throw new Error(`[content-split] Unknown collection "${key}"`);
        }

        const items = getCollection(key);
        const item = items[index];
        if (!item) {
          throw new Error(`[content-split] Missing item "${key}/${index}"`);
        }

        return `export default ${JSON.stringify(item)};`;
      }

      return null;
    },
  };
}
