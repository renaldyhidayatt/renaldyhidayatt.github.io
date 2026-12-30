<script lang="ts">
  import { getContext } from "svelte";
  import { ArrowRight, ArrowUpRight } from "@lucide/svelte";
  import Layout from "@/components/Layout.svelte";
  import DeferredMount from "@/components/DeferredMount.svelte";
  import { PRERENDER_KEY } from "@/lib/prerender";
  import {
    getBlogPostsSync,
    getCheatsheetsSync,
    getPortfolioProjectsSync,
    type PortfolioProject,
  } from "@/utils/content";
  import {
    BLOG_TOPICS,
    FEATURED_SLUGS,
    FOCUS_AREAS,
    ROLES,
    chipClass,
  } from "@/data/home";
  import SectionHeading from "@/components/home/SectionHeading.svelte";
  import ProfileTerminal from "@/components/home/ProfileTerminal.svelte";
  import RotatingStamp from "@/components/home/RotatingStamp.svelte";
  import TechMarquee from "@/components/home/TechMarquee.svelte";
  import StatsStrip from "@/components/home/StatsStrip.svelte";
  import FocusCard from "@/components/home/FocusCard.svelte";
  import ProjectCard from "@/components/home/ProjectCard.svelte";
  import PostCard from "@/components/home/PostCard.svelte";

  const isPrerender = getContext<boolean>(PRERENDER_KEY);
  const posts = getBlogPostsSync();
  const projects = getPortfolioProjectsSync();
  const sheets = getCheatsheetsSync();

  function pickFeatured(): PortfolioProject[] {
    const bySlug = new Map(projects.map((project) => [project.slug, project]));
    const picked = FEATURED_SLUGS.map((slug) => bySlug.get(slug)).filter(
      (project): project is PortfolioProject => Boolean(project)
    );

    if (picked.length === 3) return picked;

    const pickedSlugs = new Set(picked.map((project) => project.slug));
    const rest = projects.filter((project) => !pickedSlugs.has(project.slug));
    return [...picked, ...rest].slice(0, 3);
  }

  const featuredProjects = pickFeatured();
  const longestRole = ROLES.reduce((longest, role) =>
    role.length > longest.length ? role : longest
  );
</script>

<Layout maxWidth="w-full">
  <!-- ── Hero ── -->
  <section class="relative -mx-6 overflow-hidden">
    <!-- Background layers -->
    <div class="pointer-events-none absolute inset-0" aria-hidden="true">
      <div class="bg-grid absolute inset-0 opacity-80"></div>
      <div
        class="absolute -left-44 top-[-8rem] h-[30rem] w-[30rem] rounded-full opacity-70"
        style="background: radial-gradient(circle, hsl(var(--primary) / 0.3), transparent 66%)"
      ></div>
      <div
        class="absolute -right-40 bottom-[-10rem] h-[32rem] w-[32rem] rounded-full opacity-60"
        style="background: radial-gradient(circle, hsl(var(--accent) / 0.32), transparent 66%)"
      ></div>

      <!-- Brutalist decorative shapes -->
      <div
        class="absolute left-[4%] top-[14%] hidden size-9 rotate-12 border-2 border-ink bg-badge shadow-retro-sm lg:block"
      ></div>
      <div
        class="animate-float absolute bottom-[16%] left-[6%] hidden size-6 -rotate-6 border-2 border-ink bg-accent-light shadow-retro-sm lg:block"
      ></div>
      <div
        class="absolute right-[4%] top-[9%] hidden font-mono text-4xl font-black text-primary lg:block"
      >
        +
      </div>
      <div
        class="absolute bottom-[26%] right-[4%] hidden -rotate-12 font-mono text-3xl font-black text-badge lg:block"
      >
        ✦
      </div>
    </div>

    <div
      class="relative mx-auto grid min-h-[calc(100svh-8rem)] w-full max-w-6xl items-center gap-14 px-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-24"
    >
      <!-- Left: intro -->
      <div class="text-center lg:text-left">
        <p
          class="font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-muted-foreground"
        >
          <span class="text-primary">~/renaldy</span> $ whoami
        </p>

        <h1
          class="mt-4 text-[clamp(3.2rem,8vw,6.4rem)] font-black leading-[0.88] tracking-[-0.06em]"
        >
          <span class="block text-foreground">Renaldy</span>
          <span
            class="mt-2 inline-block -rotate-1 border-2 border-ink bg-badge px-4 pb-1 pt-0.5 text-badge-ink shadow-retro md:mt-3 md:px-5"
          >
            Hidayat
          </span>
        </h1>

        <!-- Status badge -->
        <div
          class="mt-6 inline-flex flex-wrap items-center justify-center gap-2 border-2 border-ink bg-surface px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-[0.16em] text-foreground shadow-retro-sm"
        >
          <span class="relative flex size-2">
            <span
              class="absolute inline-flex size-full animate-ping bg-[var(--terminal-green)] opacity-70"
            ></span>
            <span
              class="relative inline-flex size-2 bg-[var(--terminal-green)]"
            ></span>
          </span>
          Open to backend / systems roles
        </div>

        <!-- Rotating roles — CSS transform/opacity only (no JS reflow) -->
        <div
          class="mt-5 flex min-h-[3.25rem] items-start justify-center gap-2 font-mono text-sm sm:min-h-[1.75rem] md:text-base lg:justify-start"
        >
          <span class="mt-px text-primary" aria-hidden="true">➜</span>
          <div class="relative min-w-0 overflow-hidden text-left lg:flex-1">
            <span aria-hidden="true" class="invisible block font-bold tracking-tight">
              {longestRole}
            </span>
            {#each ROLES as role, index (role)}
              <span
                class="role-item font-bold tracking-tight text-foreground{index === 0
                  ? ' role-item-active'
                  : ''}"
                style="animation-delay: {index * 3}s"
              >
                {role}
              </span>
            {/each}
          </div>
        </div>

        <p
          class="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base md:text-lg lg:mx-0"
        >
          I build <span class="font-bold text-foreground">resilient backend architectures</span>{" "}
          and dig into the depths of reliable software — from message queues and databases to
          the Linux kernel itself.
        </p>

        <!-- CTA -->
        <div
          class="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start"
        >
          <a href="/portfolio" class="retro-btn group px-5! py-3!">
            Explore my work
            <ArrowRight
              class="size-4 transition-transform duration-200 group-hover:translate-x-1"
            />
          </a>
          <a href="/blog" class="retro-btn retro-btn-secondary group px-5! py-3!">
            Read the blog
            <ArrowUpRight
              class="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <!-- Stack line -->
        <div
          class="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground lg:justify-start"
        >
          <span class="text-foreground">Stack</span>
          <span class="text-primary">//</span>
          <span>Go</span>
          <span class="text-primary">·</span>
          <span>Rust</span>
          <span class="text-primary">·</span>
          <span>Java</span>
          <span class="text-primary">·</span>
          <span>TypeScript</span>
          <span class="text-primary">·</span>
          <span>Kafka</span>
          <span class="text-primary">·</span>
          <span>Kubernetes</span>
        </div>
      </div>

      <!-- Right: terminal -->
      <div class="relative mx-auto w-full max-w-xl lg:max-w-none">
        <div
          aria-hidden="true"
          class="absolute -inset-3 translate-x-2 translate-y-2 border-2 border-ink bg-accent-light sm:translate-x-3 sm:translate-y-3"
        ></div>
        <RotatingStamp />
        <ProfileTerminal />
      </div>
    </div>
  </section>

  {#if !isPrerender}
    <!-- ── Tech marquee ── -->
    <TechMarquee />

    <!-- ── Stats strip ── -->
    <DeferredMount className="content-auto mx-auto mt-10 max-w-6xl md:mt-12" minHeight={170}>
      <StatsStrip projectCount={projects.length} postCount={posts.length} sheetCount={sheets.length} />
    </DeferredMount>

    <!-- ── Focus areas ── -->
    <DeferredMount className="content-auto" minHeight={420}>
      <section class="mx-auto max-w-6xl py-20 md:py-28">
        <SectionHeading
          eyebrow="What I focus on"
          description="I like the parts of software that have to keep working after the demo ends — clean service boundaries, messages that survive failure, and telemetry that tells the truth."
          action={{ to: "/about", label: "More about me" }}
        >
          Backend depth,{" "}
          <span class="retro-highlight">systems mindset.</span>
        </SectionHeading>

        <div class="grid gap-5 md:grid-cols-2">
          {#each FOCUS_AREAS as area, index (area.number)}
            <FocusCard {area} {index} />
          {/each}
        </div>
      </section>
    </DeferredMount>

    <!-- ── Selected work ── -->
    <DeferredMount className="content-auto" minHeight={420}>
      <section class="border-t-2 border-ink/10 py-20 md:py-28">
        <div class="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Selected work"
            description="A few case studies from the lab — each one documented with the tradeoffs, architecture, and observability behind it."
            action={{ to: "/portfolio", label: "All projects" }}
          >
            Systems built to be{" "}
            <span class="text-primary">understood.</span>
          </SectionHeading>

          <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {#each featuredProjects as project, index (project.slug)}
              <ProjectCard {project} {index} />
            {/each}
          </div>
        </div>
      </section>
    </DeferredMount>

    <!-- ── Latest writing ── -->
    <DeferredMount className="content-auto" minHeight={420}>
      <section class="border-t-2 border-ink/10 pt-20 md:pt-28">
        <div
          class="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14"
        >
          <div class="lg:sticky lg:top-24 lg:self-start">
            <span class="retro-badge mb-3 inline-flex">Fresh from the terminal</span>
            <h2
              class="text-3xl font-black leading-[1.02] tracking-[-0.04em] text-foreground md:text-5xl"
            >
              Latest <span class="text-primary">Writing</span>
            </h2>
            <p class="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              Notes on backend engineering, distributed systems, and the lessons hidden inside
              production failures.
            </p>

            <div class="mt-6 flex flex-wrap gap-1.5">
              {#each BLOG_TOPICS as topic (topic)}
                <span class={chipClass}>#{topic}</span>
              {/each}
            </div>

            <div
              class="mt-8 border-l-2 border-ink pl-4 font-mono text-[11px] leading-relaxed text-muted-foreground"
            >
              <p><span class="text-primary">$</span> tail -f ./notes.log</p>
              <p>read · build · break · document · repeat</p>
            </div>

            <a href="/blog" class="retro-btn group mt-8 hidden px-5! py-3! lg:inline-flex">
              All articles
              <ArrowRight
                class="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>

          <div>
            {#if posts.length > 0}
              <div class="space-y-5">
                {#each posts.slice(0, 4) as post, index (post.slug)}
                  <PostCard {post} {index} />
                {/each}
              </div>
            {:else}
              <div
                class="retro-panel p-8 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground"
              >
                no posts found — check back soon
              </div>
            {/if}

            <div class="mt-8 text-center lg:hidden">
              <a href="/blog" class="retro-btn retro-btn-secondary group px-5! py-3!">
                All articles
                <ArrowRight
                  class="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </DeferredMount>
  {/if}
</Layout>
