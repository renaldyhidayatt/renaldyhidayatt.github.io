import { Activity, BookOpen, Network, Server } from "@lucide/svelte";
import type { Component } from "svelte";

export const revealClass = (visible: boolean) =>
  `transition-all duration-700 ease-out ${
    visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
  }`;

export const chipClass =
  "inline-flex items-center border border-ink bg-surface-secondary px-1.5 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-foreground";

export const SHORT_MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Lightweight date formatting — avoids cold-starting Intl locale data on mount.
export const formatMonthYear = (value: string) => {
  const d = new Date(value);
  return `${SHORT_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

export const formatMonthDayYear = (value: string) => {
  const d = new Date(value);
  return `${SHORT_MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
};

export const ROLES = [
  "Building backend systems",
  "Learning from production problems",
  "Trying to make things more reliable",
];

export type Tone = "muted" | "key" | "string" | "accent" | "ok" | "bold" | "plain";
export type Segment = { text: string; tone?: Tone };

export const TONE_CLASS: Record<Tone, string> = {
  muted: "text-[var(--terminal-muted)]",
  key: "text-[var(--terminal-blue)]",
  string: "text-[var(--terminal-green)]",
  accent: "text-[var(--terminal-yellow)]",
  ok: "text-[var(--terminal-green)]",
  bold: "font-bold text-white",
  plain: "text-[var(--terminal-text)]",
};

export type TerminalTab = {
  id: string;
  label: string;
  command: string;
  lines: Segment[][];
};

export const TERMINAL_TABS: TerminalTab[] = [
  {
    id: "whoami",
    label: "whoami",
    command: "whoami --verbose",
    lines: [
      [{ text: "$ whoami", tone: "muted" }],
      [{ text: "renaldy_hidayat", tone: "bold" }],
      [
        { text: "role", tone: "key" },
        { text: ": " },
        { text: "backend & systems engineer", tone: "string" },
      ],
      [
        { text: "focus", tone: "key" },
        { text: ": " },
        { text: "reliability · observability · distributed systems", tone: "string" },
      ],
      [
        { text: "stack", tone: "key" },
        { text: ": " },
        { text: "Go · Rust · Java · TypeScript", tone: "accent" },
      ],
      [
        { text: "status", tone: "key" },
        { text: ": " },
        { text: "● open to engineering opportunities", tone: "ok" },
      ],
      [{ text: "$ ./say_hello --remote", tone: "muted" }],
      [{ text: "→ let's build something that stays up.", tone: "accent" }],
    ],
  },
  {
    id: "stack",
    label: "stack.json",
    command: "cat stack.json",
    lines: [
      [{ text: "$ cat stack.json", tone: "muted" }],
      [{ text: "{" }],
      [
        { text: '  "languages"', tone: "key" },
        { text: ": " },
        { text: '["Go", "Rust", "Java", "TypeScript"]', tone: "string" },
        { text: "," },
      ],
      [
        { text: '  "messaging"', tone: "key" },
        { text: ": " },
        { text: '["Kafka", "RabbitMQ", "NATS"]', tone: "string" },
        { text: "," },
      ],
      [
        { text: '  "data"', tone: "key" },
        { text: ": " },
        { text: '["PostgreSQL", "Redis", "MongoDB"]', tone: "string" },
        { text: "," },
      ],
      [
        { text: '  "infra"', tone: "key" },
        { text: ": " },
        { text: '["Docker", "Kubernetes", "Linux", "eBPF"]', tone: "string" },
        { text: "," },
      ],
      [
        { text: '  "observability"', tone: "key" },
        { text: ": " },
        { text: '["OpenTelemetry", "Prometheus", "Grafana"]', tone: "string" },
      ],
      [{ text: "}" }],
    ],
  },
  {
    id: "now",
    label: "now",
    command: "./now --watch",
    lines: [
      [{ text: "$ ./now --watch", tone: "muted" }],
      [
        { text: "● ", tone: "ok" },
        { text: "building  ", tone: "muted" },
        { text: "PIERO AI-ERP · modular ERP + MLOps", tone: "accent" },
      ],
      [
        { text: "● ", tone: "ok" },
        { text: "studying  ", tone: "muted" },
        { text: "eBPF tracing & Linux internals", tone: "string" },
      ],
      [
        { text: "● ", tone: "ok" },
        { text: "writing   ", tone: "muted" },
        { text: "system design breakdowns", tone: "string" },
      ],
      [
        { text: "● ", tone: "ok" },
        { text: "reading   ", tone: "muted" },
        { text: "production postmortems", tone: "string" },
      ],
      [{ text: "$ ", tone: "muted" }],
      [{ text: "→ always shipping, always measuring.", tone: "accent" }],
    ],
  },
];

export const TICKER_ITEMS = [
  "Go",
  "Rust",
  "Java",
  "TypeScript",
  "Apache Kafka",
  "gRPC",
  "PostgreSQL",
  "Kubernetes",
  "eBPF",
  "OpenTelemetry",
  "Docker",
  "Redis",
  "RabbitMQ",
  "NATS",
];

export type FocusArea = {
  number: string;
  icon: Component;
  title: string;
  description: string;
  tags: string[];
  to: string;
};

export const FOCUS_AREAS: FocusArea[] = [
  {
    number: "01",
    icon: Server,
    title: "Backend Engineering",
    description:
      "APIs, services, and data models designed for clear boundaries, predictable performance, and clean ownership.",
    tags: ["Go", "Rust", "Java", "gRPC"],
    to: "/portfolio",
  },
  {
    number: "02",
    icon: Network,
    title: "Distributed Systems",
    description:
      "Messaging, consistency, and failure handling — from transactional outbox patterns to event streaming at scale.",
    tags: ["Kafka", "RabbitMQ", "NATS"],
    to: "/blog/compare-nats-rabbitmq",
  },
  {
    number: "03",
    icon: Activity,
    title: "Observability & eBPF",
    description:
      "Tracing, metrics, and kernel-level insight so production stops being a black box and starts telling a story.",
    tags: ["OpenTelemetry", "eBPF", "Prometheus"],
    to: "/portfolio/ebpf-dns-network-monitoring",
  },
  {
    number: "04",
    icon: BookOpen,
    title: "Technical Writing",
    description:
      "Case studies and cheatsheets that turn hard-won lessons into references other engineers can actually reuse.",
    tags: ["Case studies", "Cheatsheets", "Notes"],
    to: "/cheatsheet",
  },
];

export const FEATURED_SLUGS = ["piero-erp-ai", "microservice-ecommerce", "sanedgegpt"];

// Optimized WebP derivatives for the featured cards (generated with sharp).
export const FEATURED_IMAGE_SRCSET: Record<string, string> = {
  "piero-erp-ai":
    "/portofolio/optimized/piero-erp-ai-480.webp 480w, /portofolio/optimized/piero-erp-ai-800.webp 800w, /portofolio/optimized/piero-erp-ai-1280.webp 1280w",
  "microservice-ecommerce":
    "/portofolio/optimized/microservice-ecommerce-480.webp 480w, /portofolio/optimized/microservice-ecommerce-800.webp 800w, /portofolio/optimized/microservice-ecommerce-1280.webp 1280w",
  sanedgegpt:
    "/portofolio/optimized/sanedgegpt-480.webp 480w, /portofolio/optimized/sanedgegpt-800.webp 800w, /portofolio/optimized/sanedgegpt-1280.webp 1280w",
};

export const FEATURED_IMAGE_SIZES = "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw";

export const BLOG_TOPICS = ["distributed-systems", "golang", "rust", "databases", "observability"];
