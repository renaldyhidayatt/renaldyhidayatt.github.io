import {
  cheatsheetMeta,
  portofolioMeta,
  postsMeta,
} from "virtual:content-meta";

export interface TocEntry {
  title: string;
  url: string;
  items: TocEntry[];
}

interface RawBlogPost {
  slug: string;
  slugAsParams: string;
  title: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  updated_reason?: string;
  status?: string;
  excerpt?: string;
  readTime?: string;
  published?: boolean;
  tags?: string[];
  image?: string;
  toc?: TocEntry[];
  body?: string;
}

interface RawPortfolioProject {
  slug: string;
  slugAsParams: string;
  title: string;
  excerpt?: string;
  image?: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  updated_reason?: string;
  status?: string;
  tags?: string[];
  toc?: TocEntry[];
  body?: string;
}

interface RawCheatsheet {
  slug: string;
  slugAsParams: string;
  title: string;
  description?: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  status?: string;
  version?: string;
  order?: number;
  tags?: string[];
  toc?: TocEntry[];
  body?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  updated_reason?: string;
  status?: string;
  excerpt?: string;
  readTime: string;
  published?: boolean;
  tags?: string[];
  image?: string;
  toc: TocEntry[];
  content?: string;
}

export interface Cheatsheet {
  slug: string;
  title: string;
  description: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  status?: string;
  version?: string;
  order?: number;
  tags?: string[];
  toc: TocEntry[];
  content?: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  created_at?: string;
  updated_at?: string;
  updated_reason?: string;
  status: string;
  tags?: string[];
  toc: TocEntry[];
  content?: string;
}

/* ── Mappers (metadata only — no compiled MDX body) ─────────────────────── */

export function mapBlogPost(post: RawBlogPost): BlogPost {
  return {
    slug: post.slugAsParams,
    title: post.title,
    date: post.date,
    created_at: post.created_at,
    updated_at: post.updated_at,
    updated_reason: post.updated_reason,
    status: post.status,
    excerpt: post.excerpt,
    readTime: post.readTime ?? "",
    published: post.published,
    tags: post.tags || [],
    image: post.image,
    toc: [],
  };
}

export function mapPortfolioProject(project: RawPortfolioProject): PortfolioProject {
  return {
    slug: project.slugAsParams,
    title: project.title,
    excerpt: project.excerpt ?? "",
    date: project.date,
    created_at: project.created_at,
    updated_at: project.updated_at,
    updated_reason: project.updated_reason,
    image: project.image ?? "",
    status: project.status ?? "",
    tags: project.tags || [],
    toc: [],
  };
}

export function mapCheatsheet(sheet: RawCheatsheet): Cheatsheet {
  return {
    slug: sheet.slugAsParams,
    title: sheet.title,
    description: sheet.description ?? "",
    date: sheet.date,
    created_at: sheet.created_at,
    updated_at: sheet.updated_at,
    status: sheet.status,
    version: sheet.version,
    order: sheet.order,
    tags: sheet.tags || [],
    toc: [],
  };
}

/* ── Blog ────────────────────────────────────────────────────────────────── */

const rawPosts = postsMeta as RawBlogPost[];
const rawPortfolio = portofolioMeta as RawPortfolioProject[];
const rawCheatsheets = cheatsheetMeta as RawCheatsheet[];

export function getBlogPostsSync(): BlogPost[] {
  return rawPosts
    .filter((post) => post.published)
    .slice()
    .sort(
      (a, b) =>
        new Date(b.updated_at ?? b.date).getTime() -
        new Date(a.updated_at ?? a.date).getTime()
    )
    .map(mapBlogPost);
}

/* ── Portfolio ───────────────────────────────────────────────────────────── */

export function getPortfolioProjectsSync(): PortfolioProject[] {
  return rawPortfolio
    .slice()
    .sort(
      (a, b) =>
        new Date(b.updated_at ?? b.date).getTime() -
        new Date(a.updated_at ?? a.date).getTime()
    )
    .map(mapPortfolioProject);
}

/* ── Cheatsheet ─────────────────────────────────────────────────────────── */

export function getCheatsheetsSync(): Cheatsheet[] {
  return rawCheatsheets
    .slice()
    .sort(
      (a, b) =>
        (a.order ?? 99) - (b.order ?? 99) ||
        String(a.title).localeCompare(String(b.title))
    )
    .map(mapCheatsheet);
}

/**
 * Simple relevance score: number of shared tags between the source and the sheet.
 * Used for the "Related Cheatsheets" block on Blog & Portfolio pages.
 */
export function relatedCheatsheets(sourceTags: string[] = [], limit = 3): Cheatsheet[] {
  const wanted = new Set(sourceTags.map((t) => t.toLowerCase()));
  return rawCheatsheets
    .map((c) => {
      const overlap = (c.tags || []).filter((t: string) => wanted.has(t.toLowerCase())).length;
      return { c, overlap };
    })
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || (a.c.order ?? 99) - (b.c.order ?? 99))
    .slice(0, limit)
    .map((x) => mapCheatsheet(x.c));
}
