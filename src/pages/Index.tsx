import { useContext, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import DeferredMount from "@/components/DeferredMount";
import { PrerenderContext } from "@/lib/prerender";
import { useReveal } from "@/hooks/use-reveal";
import {
    getBlogPostsSync,
    getCheatsheetsSync,
    getPortfolioProjectsSync,
    type BlogPost,
    type PortfolioProject,
} from "@/utils/content";
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    BookMarked,
    BookOpen,
    Calendar,
    Clock,
    Code2,
    FileText,
    Layers,
    Network,
    Server,
    Terminal,
} from "lucide-react";

/* ── Shared bits ─────────────────────────────────────────────────────────── */

const revealClass = (visible: boolean) =>
    `transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
    }`;

const chipClass =
    "inline-flex items-center border border-ink bg-surface-secondary px-1.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-foreground";

const SHORT_MONTHS = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

// Lightweight date formatting — avoids cold-starting Intl locale data on mount.
const formatMonthYear = (value: string) => {
    const d = new Date(value);
    return `${SHORT_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};

const formatMonthDayYear = (value: string) => {
    const d = new Date(value);
    return `${SHORT_MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
};

const ROLES = [
    "Building backend systems",
    "Learning from production problems",
    "Trying to make things more reliable",
];

function SectionHeading({
    eyebrow,
    title,
    description,
    action,
}: {
    eyebrow: string;
    title: ReactNode;
    description?: string;
    action?: { to: string; label: string };
}) {
    const { ref, isVisible } = useReveal({ threshold: 0.2 });

    return (
        <div
            ref={ref}
            className={`mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between ${revealClass(
                isVisible
            )}`}
        >
            <div className="max-w-2xl">
                <span className="retro-badge mb-3 inline-flex">{eyebrow}</span>
                <h2 className="text-3xl font-black leading-[1.02] tracking-[-0.04em] text-foreground md:text-5xl">
                    {title}
                </h2>
                {description && (
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                        {description}
                    </p>
                )}
            </div>

            {action && (
                <Link
                    to={action.to}
                    className="group inline-flex shrink-0 items-center gap-2 self-start font-mono text-[11px] font-black uppercase tracking-[0.16em] text-foreground md:self-auto"
                >
                    <span className="border-b-2 border-ink pb-1 transition-colors duration-200 group-hover:border-primary group-hover:text-primary">
                        {action.label}
                    </span>
                    <ArrowUpRight className="size-4 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
            )}
        </div>
    );
}

/* ── Hero terminal ───────────────────────────────────────────────────────── */

type Tone = "muted" | "key" | "string" | "accent" | "ok" | "bold" | "plain";
type Segment = { text: string; tone?: Tone };

const TONE_CLASS: Record<Tone, string> = {
    muted: "text-[var(--terminal-muted)]",
    key: "text-[var(--terminal-blue)]",
    string: "text-[var(--terminal-green)]",
    accent: "text-[var(--terminal-yellow)]",
    ok: "text-[var(--terminal-green)]",
    bold: "font-bold text-white",
    plain: "text-[var(--terminal-text)]",
};

type TerminalTab = {
    id: string;
    label: string;
    command: string;
    lines: Segment[][];
};

const TERMINAL_TABS: TerminalTab[] = [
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

function ProfileTerminal() {
    const [activeId, setActiveId] = useState(TERMINAL_TABS[0].id);
    // Animate lines only after the user switches tabs — initial render stays
    // fully visible so it never delays LCP.
    const [animateLines, setAnimateLines] = useState(false);
    const active = TERMINAL_TABS.find((tab) => tab.id === activeId) ?? TERMINAL_TABS[0];

    return (
        <div
            className="retro-terminal relative z-10"
            role="region"
            aria-label="Interactive terminal profile"
        >
            <div className="retro-terminal-bar">
                <i />
                <i />
                <i />
                <span className="ml-2 truncate">renaldy@portfolio: ~/profile</span>
                <span className="ml-auto hidden items-center gap-1.5 font-normal sm:inline-flex">
                    <span className="inline-block size-1.5 animate-pulse rounded-full bg-[var(--terminal-green)]" />
                    live
                </span>
            </div>

            {/* Tabs */}
            <div
                className="relative z-20 flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-black/30 px-3 pt-2"
                role="tablist"
                aria-label="Terminal sections"
            >
                {TERMINAL_TABS.map((tab) => {
                    const isActive = tab.id === activeId;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            id={`terminal-tab-${tab.id}`}
                            aria-selected={isActive}
                            aria-controls="terminal-panel"
                            onClick={() => {
                                setActiveId(tab.id);
                                setAnimateLines(true);
                            }}
                            className={`shrink-0 border-t-2 px-3 pb-1.5 pt-1 font-mono text-[10px] font-bold tracking-wide transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--terminal-green)] md:text-[11px] ${
                                isActive
                                    ? "border-[var(--terminal-green)] bg-[var(--terminal-background)] text-[var(--terminal-text)]"
                                    : "border-transparent text-[var(--terminal-muted)] hover:text-[var(--terminal-text)]"
                            }`}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            <div
                id="terminal-panel"
                role="tabpanel"
                aria-labelledby={`terminal-tab-${active.id}`}
                className="relative z-20 min-h-[248px] p-5 font-mono text-[11px] leading-[1.75] tracking-tight md:min-h-[268px] md:text-[12.5px]"
            >
                <div key={active.id}>
                    {active.lines.map((line, lineIndex) => (
                        <p
                            key={`${active.id}-${lineIndex}`}
                            className={`whitespace-pre-wrap break-words ${
                                animateLines ? "terminal-line" : ""
                            }`}
                            style={
                                animateLines
                                    ? { animationDelay: `${lineIndex * 55}ms` }
                                    : undefined
                            }
                        >
                            {line.length === 0 ? (
                                <span>&nbsp;</span>
                            ) : (
                                line.map((segment, segmentIndex) => (
                                    <span
                                        key={segmentIndex}
                                        className={TONE_CLASS[segment.tone ?? "plain"]}
                                    >
                                        {segment.text}
                                    </span>
                                ))
                            )}
                        </p>
                    ))}
                </div>

                <p
                    className={`mt-1 ${animateLines ? "terminal-line" : ""}`}
                    style={animateLines ? { animationDelay: "480ms" } : undefined}
                >
                    <span className="text-[var(--terminal-green)]">➜</span>{" "}
                    <span className="text-[var(--terminal-blue)]">~</span>{" "}
                    <span className="text-[var(--terminal-muted)]">{active.command}</span>
                    <span className="terminal-cursor ml-1">▌</span>
                </p>
            </div>
        </div>
    );
}

function RotatingStamp() {
    return (
        <div
            className="pointer-events-none absolute -right-4 -top-8 z-30 hidden size-24 place-items-center md:grid lg:-right-7 lg:-top-9"
            aria-hidden="true"
        >
            <div
                className="absolute inset-0 rounded-full border-2 border-ink bg-badge"
                style={{ boxShadow: "4px 4px 0 var(--shadow)" }}
            />
            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 size-full animate-[spin_18s_linear_infinite] fill-[var(--badge-ink)]"
            >
                <defs>
                    <path
                        id="hero-stamp-path"
                        d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                    />
                </defs>
                <text
                    style={{
                        fontSize: "8.4px",
                        fontWeight: 800,
                        letterSpacing: "1.25px",
                    }}
                >
                    <textPath href="#hero-stamp-path">
                        OPEN TO WORK • BACKEND ENGINEER •
                    </textPath>
                </text>
            </svg>
            <Terminal className="relative size-6 text-badge-ink" />
        </div>
    );
}

/* ── Marquee ─────────────────────────────────────────────────────────────── */

const TICKER_ITEMS = [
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

function TechMarquee() {
    return (
        <div
            className="marquee-group relative -mx-6 overflow-hidden border-b-2 border-ink bg-surface py-3.5"
            aria-hidden="true"
            style={{ contentVisibility: "auto", containIntrinsicSize: "auto 54px" }}
        >
            <div className="flex w-max animate-marquee">
                {[0, 1].map((copy) => (
                    <div key={copy} className="flex shrink-0 items-center gap-6 pr-6">
                        {TICKER_ITEMS.map((item) => (
                            <span
                                key={`${copy}-${item}`}
                                className="flex items-center gap-6 whitespace-nowrap font-mono text-[11px] font-black uppercase tracking-[0.22em] text-foreground"
                            >
                                <span>{item}</span>
                                <span className="text-xs text-badge">✦</span>
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

/* ── Stats strip ─────────────────────────────────────────────────────────── */

function StatsStrip({
    projectCount,
    postCount,
    sheetCount,
}: {
    projectCount: number;
    postCount: number;
    sheetCount: number;
}) {
    const { ref, isVisible } = useReveal({ threshold: 0.2 });

    const stats = [
        { label: "Projects & labs", value: projectCount, icon: Layers, to: "/portfolio" },
        { label: "Cheatsheets", value: sheetCount, icon: BookMarked, to: "/cheatsheet" },
        { label: "Long-form notes", value: postCount, icon: FileText, to: "/blog" },
        { label: "Core languages", value: 5, icon: Code2, to: "/about" },
    ];

    return (
        <div
            ref={ref}
            className={`grid grid-cols-2 gap-[2px] border-2 border-ink bg-ink shadow-retro lg:grid-cols-4 ${revealClass(
                isVisible
            )}`}
        >
            {stats.map((stat) => {
                const Icon = stat.icon;
                const display =
                    stat.value >= 10
                        ? String(stat.value)
                        : String(stat.value).padStart(2, "0");

                return (
                    <Link
                        key={stat.label}
                        to={stat.to}
                        className="group relative flex flex-col bg-surface p-5 transition-colors duration-200 hover:bg-accent-light md:p-6"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <span className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground">
                                {stat.label}
                            </span>
                            <Icon className="size-4 shrink-0 text-primary transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
                        </div>
                        <span className="mt-3 text-3xl font-black leading-none tracking-tighter tabular-nums text-foreground md:text-4xl">
                            {display}
                            <span className="text-primary">.</span>
                        </span>
                    </Link>
                );
            })}
        </div>
    );
}

/* ── Focus areas ─────────────────────────────────────────────────────────── */

const FOCUS_AREAS = [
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

function FocusCard({
    area,
    index,
}: {
    area: (typeof FOCUS_AREAS)[number];
    index: number;
}) {
    const { ref, isVisible } = useReveal({ threshold: 0.08 });
    const Icon = area.icon;

    return (
        <div
            ref={ref}
            className={`h-full ${revealClass(isVisible)}`}
            style={{ transitionDelay: `${(index % 2) * 90}ms` }}
        >
            <Link to={area.to} className="group block h-full">
                <article className="relative flex h-full flex-col overflow-hidden border-2 border-ink bg-surface p-6 shadow-retro-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-retro">
                    <span className="absolute right-0 top-0 border-b-2 border-l-2 border-ink bg-surface-secondary px-2.5 py-1 font-mono text-[10px] font-black tracking-widest text-muted-foreground">
                        {area.number}
                    </span>

                    <div className="mb-5 grid size-12 place-items-center border-2 border-ink bg-accent-light shadow-retro-sm transition-transform duration-200 group-hover:-rotate-6">
                        <Icon className="size-5 text-foreground" />
                    </div>

                    <h3 className="max-w-[85%] text-xl font-black leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                        {area.title}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {area.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                        {area.tags.map((tag) => (
                            <span key={tag} className={chipClass}>
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 border-t-2 border-ink pt-4 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-primary">
                        Explore
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                </article>
            </Link>
        </div>
    );
}

/* ── Featured projects ───────────────────────────────────────────────────── */

const FEATURED_SLUGS = ["piero-erp-ai", "microservice-ecommerce", "sanedgegpt"];

// Optimized WebP derivatives for the featured cards (generated with sharp).
const FEATURED_IMAGE_SRCSET: Record<string, string> = {
    "piero-erp-ai":
        "/portofolio/optimized/piero-erp-ai-480.webp 480w, /portofolio/optimized/piero-erp-ai-800.webp 800w, /portofolio/optimized/piero-erp-ai-1280.webp 1280w",
    "microservice-ecommerce":
        "/portofolio/optimized/microservice-ecommerce-480.webp 480w, /portofolio/optimized/microservice-ecommerce-800.webp 800w, /portofolio/optimized/microservice-ecommerce-1280.webp 1280w",
    sanedgegpt:
        "/portofolio/optimized/sanedgegpt-480.webp 480w, /portofolio/optimized/sanedgegpt-800.webp 800w, /portofolio/optimized/sanedgegpt-1280.webp 1280w",
};

const FEATURED_IMAGE_SIZES = "(min-width: 1024px) 380px, (min-width: 640px) 46vw, 92vw";

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
    const { ref, isVisible } = useReveal({ threshold: 0.08 });
    const dateLabel = formatMonthYear(project.updated_at ?? project.date);

    return (
        <div
            ref={ref}
            className={`h-full ${revealClass(isVisible)}`}
            style={{ transitionDelay: `${index * 110}ms` }}
        >
            <Link to={`/portfolio/${project.slug}`} className="group block h-full">
                <article className="flex h-full flex-col overflow-hidden border-2 border-ink bg-surface shadow-retro-sm transition-all duration-200 hover:-translate-y-1.5 hover:shadow-retro">
                    <div className="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-muted">
                        {project.image ? (
                            <picture className="block h-full w-full">
                                {FEATURED_IMAGE_SRCSET[project.slug] && (
                                    <source
                                        type="image/webp"
                                        srcSet={FEATURED_IMAGE_SRCSET[project.slug]}
                                        sizes={FEATURED_IMAGE_SIZES}
                                    />
                                )}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    width={1600}
                                    height={1000}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                                />
                            </picture>
                        ) : (
                            <div className="grid h-full w-full place-items-center bg-accent-light font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                case study
                            </div>
                        )}
                        <span className="absolute left-3 top-3 border-2 border-ink bg-badge px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-badge-ink shadow-retro-sm">
                            Case study
                        </span>
                        <span className="absolute bottom-3 right-3 border-2 border-ink bg-surface px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-foreground shadow-retro-sm">
                            0{index + 1} / 03
                        </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                        <div className="flex flex-wrap gap-1.5">
                            {(project.tags ?? []).slice(0, 3).map((tag) => (
                                <span key={tag} className={chipClass}>
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <h3 className="mt-3 line-clamp-2 text-lg font-black leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary">
                            {project.title}
                        </h3>

                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
                            {project.excerpt}
                        </p>

                        <div className="mt-auto pt-5">
                            <div className="flex items-center justify-between border-t-2 border-ink pt-4">
                                <time
                                    dateTime={project.updated_at ?? project.date}
                                    className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
                                >
                                    <Calendar className="size-3.5" />
                                    {dateLabel}
                                </time>
                                <span className="flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                                    Open
                                    <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                                </span>
                            </div>
                        </div>
                    </div>
                </article>
            </Link>
        </div>
    );
}

/* ── Latest posts ────────────────────────────────────────────────────────── */

const BLOG_TOPICS = ["distributed-systems", "golang", "rust", "databases", "observability"];

function PostCard({ post, index }: { post: BlogPost; index: number }) {
    const { ref, isVisible } = useReveal({ threshold: 0.08 });
    const readTime = post.readTime?.trim() || "5 min read";
    const dateLabel = formatMonthDayYear(post.date);

    return (
        <div
            ref={ref}
            className={revealClass(isVisible)}
            style={{ transitionDelay: `${index * 70}ms` }}
        >
            <Link to={`/blog/${post.slug}`} className="group block">
                <article className="relative overflow-hidden border-2 border-ink bg-surface p-5 shadow-retro-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-retro md:p-6">
                    <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-0 bg-badge transition-transform duration-300 group-hover:scale-y-100"
                    />

                    <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-black tracking-widest text-muted-foreground">
                            {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px flex-1 bg-ink/20" />
                        <span className="flex flex-wrap justify-end gap-1.5">
                            {(post.tags ?? []).slice(0, 2).map((tag) => (
                                <span
                                    key={tag}
                                    className="border border-ink bg-surface-secondary px-1.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-foreground transition-colors duration-200 group-hover:bg-accent-light"
                                >
                                    {tag}
                                </span>
                            ))}
                        </span>
                    </div>

                    <h3 className="mt-3 line-clamp-2 text-xl font-black leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary md:text-2xl">
                        {post.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {post.excerpt}
                    </p>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-ink pt-4">
                        <div className="flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            <time dateTime={post.date} className="flex items-center gap-1.5">
                                <Calendar className="size-3.5" />
                                {dateLabel}
                            </time>
                            <span className="hidden items-center gap-1.5 sm:flex">
                                <Clock className="size-3.5" />
                                {readTime}
                            </span>
                        </div>
                        <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-primary">
                            Read
                            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                    </div>
                </article>
            </Link>
        </div>
    );
}

/* ── Main page ───────────────────────────────────────────────────────────── */

const Index = () => {
    const isPrerender = useContext(PrerenderContext);
    const posts = useMemo(() => getBlogPostsSync(), []);
    const projects = useMemo(() => getPortfolioProjectsSync(), []);
    const sheets = useMemo(() => getCheatsheetsSync(), []);

    const featuredProjects = useMemo(() => {
        const bySlug = new Map(projects.map((project) => [project.slug, project]));
        const picked = FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(
            (project): project is PortfolioProject => Boolean(project)
        );

        if (picked.length === 3) return picked;

        const pickedSlugs = new Set(picked.map((project) => project.slug));
        const rest = projects.filter((project) => !pickedSlugs.has(project.slug));
        return [...picked, ...rest].slice(0, 3);
    }, [projects]);

    return (
        <Layout maxWidth="w-full">
            {/* ── Hero ── */}
            <section className="relative -mx-6 overflow-hidden">
                {/* Background layers */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <div className="bg-grid absolute inset-0 opacity-80" />
                    <div
                        className="absolute -left-44 top-[-8rem] h-[30rem] w-[30rem] rounded-full opacity-70"
                        style={{
                            background:
                                "radial-gradient(circle, hsl(var(--primary) / 0.3), transparent 66%)",
                        }}
                    />
                    <div
                        className="absolute -right-40 bottom-[-10rem] h-[32rem] w-[32rem] rounded-full opacity-60"
                        style={{
                            background:
                                "radial-gradient(circle, hsl(var(--accent) / 0.32), transparent 66%)",
                        }}
                    />

                    {/* Brutalist decorative shapes */}
                    <div className="absolute left-[4%] top-[14%] hidden size-9 rotate-12 border-2 border-ink bg-badge shadow-retro-sm lg:block" />
                    <div className="animate-float absolute left-[6%] bottom-[16%] hidden size-6 -rotate-6 border-2 border-ink bg-accent-light shadow-retro-sm lg:block" />
                    <div className="absolute right-[4%] top-[9%] hidden font-mono text-4xl font-black text-primary lg:block">
                        +
                    </div>
                    <div className="absolute bottom-[26%] right-[4%] hidden -rotate-12 font-mono text-3xl font-black text-badge lg:block">
                        ✦
                    </div>
                </div>

                <div className="relative mx-auto grid min-h-[calc(100svh-8rem)] w-full max-w-6xl items-center gap-14 px-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-24">
                    {/* Left: intro */}
                    <div className="text-center lg:text-left">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.32em] text-muted-foreground">
                            <span className="text-primary">~/renaldy</span> $ whoami
                        </p>

                        <h1 className="mt-4 text-[clamp(3.2rem,8vw,6.4rem)] font-black leading-[0.88] tracking-[-0.06em]">
                            <span className="block text-foreground">Renaldy</span>
                            <span className="mt-2 inline-block -rotate-1 border-2 border-ink bg-badge px-4 pb-1 pt-0.5 text-badge-ink shadow-retro md:mt-3 md:px-5">
                                Hidayat
                            </span>
                        </h1>

                        {/* Status badge */}
                        <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2 border-2 border-ink bg-surface px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-foreground shadow-retro-sm">
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping bg-[var(--terminal-green)] opacity-70" />
                                <span className="relative inline-flex size-2 bg-[var(--terminal-green)]" />
                            </span>
                            Open to backend / systems roles
                        </div>

                        {/* Rotating roles — CSS transform/opacity only (no JS reflow) */}
                        <div className="mt-5 flex min-h-[3.25rem] items-start justify-center gap-2 font-mono text-sm sm:min-h-[1.75rem] md:text-base lg:justify-start">
                            <span className="mt-px text-primary" aria-hidden="true">➜</span>
                            <div className="relative flex-1 overflow-hidden text-left">
                                <span
                                    aria-hidden="true"
                                    className="invisible block font-bold tracking-tight"
                                >
                                    {ROLES.reduce((longest, role) =>
                                        role.length > longest.length ? role : longest
                                    )}
                                </span>
                                {ROLES.map((role, index) => (
                                    <span
                                        key={role}
                                        className={`role-item font-bold tracking-tight text-foreground${
                                            index === 0 ? " role-item-active" : ""
                                        }`}
                                        style={{ animationDelay: `${index * 3}s` }}
                                    >
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg lg:mx-0">
                            I build <span className="font-bold text-foreground">resilient backend architectures</span>{" "}
                            and dig into the depths of reliable software — from message queues and
                            databases to the Linux kernel itself.
                        </p>

                        {/* CTA */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
                            <Link to="/portfolio" className="retro-btn group !px-5 !py-3">
                                Explore my work
                                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                            <Link
                                to="/blog"
                                className="retro-btn retro-btn-secondary group !px-5 !py-3"
                            >
                                Read the blog
                                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </Link>
                        </div>

                        {/* Stack line */}
                        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground lg:justify-start">
                            <span className="text-foreground">Stack</span>
                            <span className="text-primary">//</span>
                            <span>Go</span>
                            <span className="text-primary">·</span>
                            <span>Rust</span>
                            <span className="text-primary">·</span>
                            <span>Java</span>
                            <span className="text-primary">·</span>
                            <span>TypeScript</span>
                            <span className="text-primary">·</span>
                            <span>Kafka</span>
                            <span className="text-primary">·</span>
                            <span>Kubernetes</span>
                        </div>
                    </div>

                    {/* Right: terminal */}
                    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                        <div
                            aria-hidden="true"
                            className="absolute -inset-3 translate-x-2 translate-y-2 border-2 border-ink bg-accent-light sm:translate-x-3 sm:translate-y-3"
                        />
                        <RotatingStamp />
                        <ProfileTerminal />
                    </div>
                </div>
            </section>

            {!isPrerender && (
                <>
                    {/* ── Tech marquee ── */}
                    <TechMarquee />

            {/* ── Stats strip ── */}
            <DeferredMount className="content-auto mx-auto mt-10 max-w-6xl md:mt-12" minHeight={170}>
                <StatsStrip
                    projectCount={projects.length}
                    postCount={posts.length}
                    sheetCount={sheets.length}
                />
            </DeferredMount>

            {/* ── Focus areas ── */}
            <DeferredMount className="content-auto" minHeight={420}>
            <section className="mx-auto max-w-6xl py-20 md:py-28">
                <SectionHeading
                    eyebrow="What I focus on"
                    title={
                        <>
                            Backend depth,{" "}
                            <span className="retro-highlight">systems mindset.</span>
                        </>
                    }
                    description="I like the parts of software that have to keep working after the demo ends — clean service boundaries, messages that survive failure, and telemetry that tells the truth."
                    action={{ to: "/about", label: "More about me" }}
                />

                <div className="grid gap-5 md:grid-cols-2">
                    {FOCUS_AREAS.map((area, index) => (
                        <FocusCard key={area.number} area={area} index={index} />
                    ))}
                </div>
            </section>
            </DeferredMount>

            {/* ── Selected work ── */}
            <DeferredMount className="content-auto" minHeight={420}>
            <section className="border-t-2 border-ink/10 py-20 md:py-28">
                <div className="mx-auto max-w-6xl">
                    <SectionHeading
                        eyebrow="Selected work"
                        title={
                            <>
                                Systems built to be{" "}
                                <span className="text-primary">understood.</span>
                            </>
                        }
                        description="A few case studies from the lab — each one documented with the tradeoffs, architecture, and observability behind it."
                        action={{ to: "/portfolio", label: "All projects" }}
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredProjects.map((project, index) => (
                            <ProjectCard key={project.slug} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>
            </DeferredMount>

            {/* ── Latest writing ── */}
            <DeferredMount className="content-auto" minHeight={420}>
            <section className="border-t-2 border-ink/10 pt-20 md:pt-28">
                <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
                    <div className="lg:sticky lg:top-24 lg:self-start">
                        <span className="retro-badge mb-3 inline-flex">Fresh from the terminal</span>
                        <h2 className="text-3xl font-black leading-[1.02] tracking-[-0.04em] text-foreground md:text-5xl">
                            Latest <span className="text-primary">Writing</span>
                        </h2>
                        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                            Notes on backend engineering, distributed systems, and the lessons
                            hidden inside production failures.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-1.5">
                            {BLOG_TOPICS.map((topic) => (
                                <span key={topic} className={chipClass}>
                                    #{topic}
                                </span>
                            ))}
                        </div>

                        <div className="mt-8 border-l-2 border-ink pl-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
                            <p>
                                <span className="text-primary">$</span> tail -f ./notes.log
                            </p>
                            <p>read · build · break · document · repeat</p>
                        </div>

                        <Link to="/blog" className="retro-btn group mt-8 hidden !px-5 !py-3 lg:inline-flex">
                            All articles
                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                    </div>

                    <div>
                        {posts.length > 0 ? (
                            <div className="space-y-5">
                                {posts.slice(0, 4).map((post, index) => (
                                    <PostCard key={post.slug} post={post} index={index} />
                                ))}
                            </div>
                        ) : (
                            <div className="retro-panel p-8 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
                                no posts found — check back soon
                            </div>
                        )}

                        <div className="mt-8 text-center lg:hidden">
                            <Link to="/blog" className="retro-btn retro-btn-secondary group !px-5 !py-3">
                                All articles
                                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            </DeferredMount>
                </>
            )}
        </Layout>
    );
};

export default Index;
