import { render as renderSvelte } from "svelte/server";
import PrerenderApp from "./PrerenderApp.svelte";
import { setServerPath } from "./lib/router.svelte";
import { getRouteMeta, renderHead } from "./lib/head";
import {
  getBlogPost,
  getBlogPosts,
  getBlogPostsSync,
  getCheatsheet,
  getCheatsheets,
  getCheatsheetsSync,
  getPortfolioProject,
  getPortfolioProjects,
  getPortfolioProjectsSync,
} from "./utils/mdx";
import { CERTIFICATES } from "./data/certificates";

export type PrerenderRouteInfo = {
  path: string;
  lastmod?: string;
};

function normalize(rawPath: string) {
  let path = (rawPath.split("?")[0] || "/").split("#")[0];
  if (!path.startsWith("/")) path = "/" + path;
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path;
}

export function listRoutes(): PrerenderRouteInfo[] {
  const routes: PrerenderRouteInfo[] = [
    { path: "/" },
    { path: "/blog" },
    { path: "/portfolio" },
    { path: "/cheatsheet" },
    { path: "/sertifikat" },
    { path: "/about" },
    { path: "/stats" },
  ];

  for (const post of getBlogPostsSync()) {
    routes.push({
      path: `/blog/${post.slug}`,
      lastmod: post.updated_at ?? post.date,
    });
  }
  for (const project of getPortfolioProjectsSync()) {
    routes.push({
      path: `/portfolio/${project.slug}`,
      lastmod: project.updated_at ?? project.date,
    });
  }
  for (const sheet of getCheatsheetsSync()) {
    routes.push({
      path: `/cheatsheet/${sheet.slug}`,
      lastmod: sheet.updated_at ?? sheet.date,
    });
  }
  for (const cert of CERTIFICATES) {
    routes.push({ path: `/sertifikat/${cert.slug}` });
  }

  return routes;
}

async function resolveRoute(path: string): Promise<{ page: string; props?: any }> {
  if (path === "/") return { page: "index" };
  if (path === "/blog") return { page: "blog" };
  if (path === "/portfolio") return { page: "portfolio" };
  if (path === "/cheatsheet") return { page: "cheatsheet" };
  if (path === "/sertifikat") return { page: "sertifikat" };
  if (path === "/about") return { page: "about" };
  if (path === "/stats") return { page: "stats" };

  if (path.startsWith("/blog/")) {
    const slug = decodeURIComponent(path.slice("/blog/".length));
    const [post, all] = await Promise.all([getBlogPost(slug), getBlogPosts()]);
    if (!post) return { page: "notFound" };
    return { page: "blogPost", props: { slug, initialPost: post, initialAll: all } };
  }

  if (path.startsWith("/portfolio/")) {
    const slug = decodeURIComponent(path.slice("/portfolio/".length));
    const [project, all] = await Promise.all([
      getPortfolioProject(slug),
      getPortfolioProjects(),
    ]);
    if (!project) return { page: "notFound" };
    return {
      page: "portfolioProject",
      props: { slug, initialProject: project, initialAll: all },
    };
  }

  if (path.startsWith("/cheatsheet/")) {
    const slug = decodeURIComponent(path.slice("/cheatsheet/".length));
    const [sheet, all] = await Promise.all([getCheatsheet(slug), getCheatsheets()]);
    if (!sheet) return { page: "notFound" };
    return {
      page: "cheatsheetDoc",
      props: { slug, initialSheet: sheet, initialAll: all },
    };
  }

  if (path.startsWith("/sertifikat/")) {
    const slug = decodeURIComponent(path.slice("/sertifikat/".length));
    if (!CERTIFICATES.some((cert) => cert.slug === slug)) return { page: "notFound" };
    return { page: "sertifikatDetail", props: { slug } };
  }

  return { page: "notFound" };
}

export async function render(rawPath = "/") {
  const path = normalize(rawPath);
  setServerPath(path);
  const route = await resolveRoute(path);
  const { body } = renderSvelte(PrerenderApp, { props: { route } });
  const meta = getRouteMeta(path);
  return { body, head: renderHead(meta), meta };
}
