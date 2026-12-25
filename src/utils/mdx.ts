import {
  cheatsheetMeta,
  portofolioMeta,
  postsMeta,
} from "virtual:content-meta";
import {
  cheatsheetLoaders,
  portofolioLoaders,
  postLoaders,
} from "virtual:content-loaders";
import {
  getBlogPostsSync,
  getCheatsheetsSync,
  getPortfolioProjectsSync,
  mapBlogPost,
  mapCheatsheet,
  mapPortfolioProject,
  relatedCheatsheets,
  type BlogPost,
  type Cheatsheet,
  type PortfolioProject,
} from "./content";

export type { BlogPost, Cheatsheet, PortfolioProject };
export {
  getBlogPostsSync,
  getCheatsheetsSync,
  getPortfolioProjectsSync,
  relatedCheatsheets,
};

/* ── Blog ────────────────────────────────────────────────────────────────── */

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return getBlogPostsSync();
  } catch (error) {
    console.error("Failed to load blog posts:", error);
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const meta = postsMeta.find((post) => post.slugAsParams === slug);
    const loader = postLoaders[slug];
    if (!meta || !loader) return null;

    const full = (await loader()).default;

    return {
      ...mapBlogPost(meta),
      toc: full.toc ?? [],
      content: full.body ?? "",
    };
  } catch (error) {
    console.error(`Failed to load blog post: ${slug}`, error);
    return null;
  }
}

/* ── Portfolio ───────────────────────────────────────────────────────────── */

export async function getPortfolioProjects(): Promise<PortfolioProject[]> {
  try {
    return getPortfolioProjectsSync();
  } catch (error) {
    console.error("Failed to load portfolio projects:", error);
    return [];
  }
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  try {
    const meta = portofolioMeta.find((project) => project.slugAsParams === slug);
    const loader = portofolioLoaders[slug];
    if (!meta || !loader) return null;

    const full = (await loader()).default;

    return {
      ...mapPortfolioProject(meta),
      toc: full.toc ?? [],
      content: full.body ?? "",
    };
  } catch (error) {
    console.error(`Failed to load portfolio project: ${slug}`, error);
    return null;
  }
}

/* ── Cheatsheet ─────────────────────────────────────────────────────────── */

export async function getCheatsheets(): Promise<Cheatsheet[]> {
  try {
    return getCheatsheetsSync();
  } catch (error) {
    console.error("Failed to load cheatsheets:", error);
    return [];
  }
}

export async function getCheatsheet(slug: string): Promise<Cheatsheet | null> {
  try {
    const meta = cheatsheetMeta.find((sheet) => sheet.slugAsParams === slug);
    const loader = cheatsheetLoaders[slug];
    if (!meta || !loader) return null;

    const full = (await loader()).default;

    return {
      ...mapCheatsheet(meta),
      toc: full.toc ?? [],
      content: full.body ?? "",
    };
  } catch (error) {
    console.error(`Failed to load cheatsheet: ${slug}`, error);
    return null;
  }
}
