import {
  getBlogPostsSync,
  getCheatsheetsSync,
  getPortfolioProjectsSync,
} from "@/utils/content";
import { CERTIFICATES } from "@/data/certificates";

export const SITE_URL = "https://renaldyhidayatt.my.id";
export const SITE_NAME = "Renaldy Hidayat";
export const DEFAULT_TITLE = "Renaldy Hidayat — Backend & Systems Engineer";
export const DEFAULT_DESCRIPTION =
  "Portfolio and engineering notes by Renaldy Hidayat — backend systems, distributed messaging, observability, eBPF, and production case studies.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export type RouteMeta = {
  title: string;
  description: string;
  canonical: string;
  type: "website" | "article" | "profile";
  image: string;
  imageAlt: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
};

function normalize(path: string) {
  let p = (path.split("?")[0] || "/").split("#")[0];
  if (!p.startsWith("/")) p = "/" + p;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

function absolute(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

function buildMeta(
  path: string,
  data: {
    title: string;
    description: string;
    type?: RouteMeta["type"];
    image?: string;
    imageAlt?: string;
    noindex?: boolean;
    jsonLd?: Record<string, unknown>[];
  }
): RouteMeta {
  const title = data.title === DEFAULT_TITLE ? data.title : `${data.title} — ${SITE_NAME}`;
  return {
    title,
    description: data.description || DEFAULT_DESCRIPTION,
    canonical: `${SITE_URL}${path === "/" ? "/" : path}`,
    type: data.type ?? "website",
    image: data.image ? absolute(data.image) : DEFAULT_OG_IMAGE,
    imageAlt: data.imageAlt ?? DEFAULT_TITLE,
    noindex: data.noindex,
    jsonLd: data.jsonLd,
  };
}

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  jobTitle: "Backend & Systems Engineer",
  description: DEFAULT_DESCRIPTION,
  sameAs: [
    "https://github.com/renaldyhidayatt",
    "https://linkedin.com/in/renaldyhidayatt",
  ],
  knowsAbout: [
    "Backend Engineering",
    "Distributed Systems",
    "Observability",
    "eBPF",
    "Go",
    "Rust",
    "Java",
    "TypeScript",
    "Apache Kafka",
    "Kubernetes",
  ],
};

export function getRouteMeta(rawPath: string): RouteMeta {
  const path = normalize(rawPath);

  if (path === "/") {
    return buildMeta(path, {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      type: "profile",
      jsonLd: [personJsonLd],
    });
  }

  if (path === "/blog") {
    return buildMeta(path, {
      title: "Blog",
      description:
        "Technical notes and case studies on backend systems, distributed messaging, databases, and observability by Renaldy Hidayat.",
    });
  }

  if (path.startsWith("/blog/")) {
    const slug = decodeURIComponent(path.slice("/blog/".length));
    const post = getBlogPostsSync().find((item) => item.slug === slug);
    if (post) {
      const url = `${SITE_URL}/blog/${post.slug}`;
      return buildMeta(path, {
        title: post.title,
        description: post.excerpt || DEFAULT_DESCRIPTION,
        type: "article",
        image: post.image && post.image.startsWith("/") ? post.image : undefined,
        imageAlt: post.title,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt || DEFAULT_DESCRIPTION,
            url,
            mainEntityOfPage: url,
            datePublished: post.created_at ?? post.date,
            dateModified: post.updated_at ?? post.date,
            author: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
            publisher: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
            image: post.image ? absolute(post.image) : DEFAULT_OG_IMAGE,
            keywords: (post.tags ?? []).join(", "),
          },
        ],
      });
    }
  }

  if (path === "/portfolio") {
    return buildMeta(path, {
      title: "Portfolio",
      description:
        "Backend, distributed systems, and systems programming projects by Renaldy Hidayat — architecture notes, tradeoffs, and production patterns.",
    });
  }

  if (path.startsWith("/portfolio/")) {
    const slug = decodeURIComponent(path.slice("/portfolio/".length));
    const project = getPortfolioProjectsSync().find((item) => item.slug === slug);
    if (project) {
      const url = `${SITE_URL}/portfolio/${project.slug}`;
      return buildMeta(path, {
        title: project.title,
        description: project.excerpt || DEFAULT_DESCRIPTION,
        type: "article",
        image: project.image && project.image.startsWith("/") ? project.image : undefined,
        imageAlt: project.title,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.title,
            description: project.excerpt || DEFAULT_DESCRIPTION,
            url,
            dateCreated: project.created_at ?? project.date,
            dateModified: project.updated_at ?? project.date,
            author: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
            image: project.image ? absolute(project.image) : DEFAULT_OG_IMAGE,
            keywords: (project.tags ?? []).join(", "),
          },
        ],
      });
    }
  }

  if (path === "/cheatsheet") {
    return buildMeta(path, {
      title: "Cheatsheets",
      description:
        "Practical engineering cheatsheets by Renaldy Hidayat — databases, messaging, observability, Kubernetes, and systems tooling.",
    });
  }

  if (path.startsWith("/cheatsheet/")) {
    const slug = decodeURIComponent(path.slice("/cheatsheet/".length));
    const sheet = getCheatsheetsSync().find((item) => item.slug === slug);
    if (sheet) {
      const url = `${SITE_URL}/cheatsheet/${sheet.slug}`;
      return buildMeta(path, {
        title: sheet.title,
        description: sheet.description || DEFAULT_DESCRIPTION,
        type: "article",
        imageAlt: sheet.title,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: sheet.title,
            description: sheet.description || DEFAULT_DESCRIPTION,
            url,
            datePublished: sheet.created_at ?? sheet.date,
            dateModified: sheet.updated_at ?? sheet.date,
            author: { "@type": "Person", name: SITE_NAME, url: `${SITE_URL}/` },
            keywords: (sheet.tags ?? []).join(", "),
          },
        ],
      });
    }
  }

  if (path === "/sertifikat") {
    return buildMeta(path, {
      title: "Certificates",
      description:
        "Verified certificates and credentials held by Renaldy Hidayat — security, networking, and cloud engineering.",
    });
  }

  if (path.startsWith("/sertifikat/")) {
    const slug = decodeURIComponent(path.slice("/sertifikat/".length));
    const cert = CERTIFICATES.find((item) => item.slug === slug);
    if (cert) {
      const url = `${SITE_URL}/sertifikat/${cert.slug}`;
      return buildMeta(path, {
        title: cert.title,
        description: cert.description,
        type: "article",
        imageAlt: cert.title,
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "EducationalOccupationalCredential",
            name: cert.title,
            description: cert.description,
            url,
            dateCreated: cert.year,
            recognizedBy: { "@type": "Organization", name: cert.issuer },
            credentialSubject: { "@type": "Person", name: SITE_NAME },
          },
        ],
      });
    }
  }

  if (path === "/about") {
    return buildMeta(path, {
      title: "About",
      description:
        "About Renaldy Hidayat — backend and systems engineer focused on reliable services, distributed messaging, observability, and eBPF.",
      type: "profile",
    });
  }

  if (path === "/stats") {
    return buildMeta(path, {
      title: "Coding Stats",
      description: "Coding activity and language statistics for Renaldy Hidayat.",
    });
  }

  return buildMeta(path, {
    title: "Page not found",
    description: "The page you are looking for does not exist.",
    noindex: true,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function jsonLdScript(meta: RouteMeta) {
  if (!meta.jsonLd?.length) return "";
  const payload = JSON.stringify(meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd)
    .replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${payload}</script>`;
}

/** Serialize route meta into the <head> block used by index.html and prerendered pages. */
export function renderHead(meta: RouteMeta): string {
  const t = escapeHtml(meta.title);
  const d = escapeHtml(meta.description);
  const url = escapeHtml(meta.canonical);
  const image = escapeHtml(meta.image);
  const imageAlt = escapeHtml(meta.imageAlt);
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : "",
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${imageAlt}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${imageAlt}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${SITE_NAME} — Blog" href="${SITE_URL}/rss.xml" />`,
    jsonLdScript(meta),
  ]
    .filter(Boolean)
    .join("\n  ");
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

/** Update document head on client-side navigation. */
export function applyRouteMeta(rawPath: string) {
  if (typeof document === "undefined") return;
  const meta = getRouteMeta(rawPath);

  document.title = meta.title;

  upsertMeta("name", "description", meta.description);
  if (meta.noindex) {
    upsertMeta("name", "robots", "noindex");
  } else {
    removeMeta("name", "robots");
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = meta.canonical;

  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:type", meta.type);
  upsertMeta("property", "og:url", meta.canonical);
  upsertMeta("property", "og:image", meta.image);
  upsertMeta("property", "og:image:alt", meta.imageAlt);

  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertMeta("name", "twitter:image", meta.image);
  upsertMeta("name", "twitter:image:alt", meta.imageAlt);

  const existingLd = document.getElementById("route-jsonld");
  if (meta.jsonLd?.length) {
    const script = (existingLd as HTMLScriptElement | null) ?? document.createElement("script");
    script.id = "route-jsonld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(
      meta.jsonLd.length === 1 ? meta.jsonLd[0] : meta.jsonLd
    );
    if (!existingLd) document.head.appendChild(script);
  } else if (existingLd) {
    existingLd.remove();
  }
}
