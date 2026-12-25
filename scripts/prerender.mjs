import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const distDir = path.resolve(root, process.argv[2] ?? "dist");
const ssrDir = path.resolve(root, process.argv[3] ?? ".prerender");

// Render with production React builds (quiet, no dev-only useLayoutEffect warnings).
process.env.NODE_ENV = "production";

const serverEntry = path.join(ssrDir, "entry-server.js");

if (!fs.existsSync(serverEntry)) {
  throw new Error(`[prerender] Missing SSR entry: ${serverEntry}`);
}

const { render } = await import(pathToFileURL(serverEntry).href);

const homepageHtml = await render();
const indexPath = path.join(distDir, "index.html");

if (!fs.existsSync(indexPath)) {
  throw new Error(`[prerender] Missing built index.html at ${indexPath}`);
}

let html = fs.readFileSync(indexPath, "utf8");
const marker = '<div id="root"></div>';

if (!html.includes(marker)) {
  throw new Error(
    `[prerender] Could not find ${marker} in ${indexPath}; aborting to avoid a broken build.`
  );
}

html = html.replace(
  marker,
  `<div id="root" data-prerendered="true">${homepageHtml}</div>`
);

fs.writeFileSync(indexPath, html, "utf8");
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(
  `[prerender] Injected ${(homepageHtml.length / 1024).toFixed(1)} KiB of static home markup into ${indexPath}`
);
