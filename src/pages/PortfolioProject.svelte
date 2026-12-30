<script lang="ts">
  import { onMount } from "svelte";
  import Layout from "@/components/Layout.svelte";
  import MDXContent from "@/components/MDXContent.svelte";
  import ReadingProgress from "@/components/ReadingProgress.svelte";
  import TableOfContents from "@/components/TableOfContents.svelte";
  import RelatedCheatsheets from "@/components/RelatedCheatsheets.svelte";
  import { getPortfolioProject, getPortfolioProjects } from "@/utils/mdx";
  import type { PortfolioProject } from "@/utils/content";
  import { ArrowLeft, ExternalLink } from "@lucide/svelte";

  let {
    slug,
    initialProject,
    initialAll,
  }: {
    slug: string;
    initialProject?: PortfolioProject | null;
    initialAll?: PortfolioProject[];
  } = $props();

  // svelte-ignore state_referenced_locally
  let project = $state<PortfolioProject | null>(initialProject ?? null);
  // svelte-ignore state_referenced_locally
  let allProjects = $state<PortfolioProject[]>(initialAll ?? []);
  // svelte-ignore state_referenced_locally
  let isLoading = $state(initialProject === undefined);
  // svelte-ignore state_referenced_locally
  let error = $state<unknown>(initialProject === null ? new Error("Not found") : null);

  onMount(async () => {
    if (initialProject !== undefined) return;
    try {
      const [p, all] = await Promise.all([
        getPortfolioProject(slug),
        getPortfolioProjects(),
      ]);
      if (!p) {
        error = new Error("Not found");
      } else {
        project = p;
      }
      allProjects = all;
    } catch (err) {
      error = err;
    } finally {
      isLoading = false;
    }
  });

  const latestProjects = $derived.by(() => {
    if (!project || allProjects.length === 0) return [];
    const otherProjects = allProjects.filter((p) => p.slug !== slug);
    return otherProjects.slice(0, 3);
  });
</script>

{#if isLoading}
  <Layout>
    <main class="mx-auto max-w-[720px] px-6 py-20">
      <div class="flex min-h-[60vh] items-center justify-center">
        <div class="space-y-4 text-center">
          <div
            class="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent"
          ></div>
          <p class="text-sm font-medium text-muted-foreground">Loading project...</p>
        </div>
      </div>
    </main>
  </Layout>
{:else if error || !project}
  <Layout>
    <main class="mx-auto max-w-[720px] px-6 py-20">
      <div class="flex min-h-[60vh] items-center justify-center">
        <div class="space-y-6 text-center">
          <div class="text-6xl">💼</div>
          <div class="space-y-2">
            <h1 class="text-2xl font-bold text-foreground">Project Not Found</h1>
            <p class="text-sm text-muted-foreground">
              The project you're looking for doesn't exist or has been moved.
            </p>
          </div>
          <a
            href="/portfolio"
            class="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft class="h-4 w-4" />
            Back to Portfolio
          </a>
        </div>
      </div>
    </main>
  </Layout>
{:else}
  <Layout maxWidth="max-w-screen-2xl">
    <ReadingProgress />
    <main class="pb-20 md:pb-0">
      <!-- ── Project Header ─────────────────────────────── -->
      <div class="mx-auto max-w-screen-xl px-6 pt-12">
        <div class="max-w-[720px]">
          <a
            href="/portfolio"
            class="group mb-10 inline-flex items-center gap-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft class="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </a>

          <header class="space-y-5 pb-10">
            <!-- Status badge -->
            <span
              class="inline-flex border-2 border-border bg-accent px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
              style="box-shadow: 2px 2px 0 hsl(var(--border))"
            >
              {project.status}
            </span>

            <!-- Title -->
            <h1
              class="text-4xl font-black leading-[1.1] tracking-tight text-foreground md:text-5xl"
            >
              {project.title}
            </h1>

            <!-- Excerpt -->
            <p
              class="max-w-[600px] text-base leading-relaxed text-muted-foreground"
              style="font-family: var(--font-mono)"
            >
              {project.excerpt}
            </p>

            <!-- Tech Stack -->
            <div class="space-y-3 pt-2">
              <h3
                class="inline-block px-2 py-0.5 text-[11px] font-black uppercase tracking-[0.2em]"
                style="background: hsl(var(--foreground)); color: hsl(var(--background)); border: 2px solid hsl(var(--border))"
              >
                Tech Stack
              </h3>
              <div class="flex flex-wrap gap-2">
                {#each project.tags ?? [] as tech (tech)}
                  <span
                    class="border-2 border-border bg-accent px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
                    style="box-shadow: 2px 2px 0 hsl(var(--border)); font-family: var(--font-mono)"
                  >
                    {tech}
                  </span>
                {/each}
              </div>
            </div>
          </header>

          <!-- Divider -->
          <div class="h-[3px] bg-border"></div>
        </div>
      </div>

      <!-- ── Project Body & TOC ────────────────────────── -->
      <div
        class="mx-auto mt-12 grid max-w-screen-xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_280px] lg:gap-24 xl:gap-32"
      >
        <article class="w-full max-w-[720px]">
          <MDXContent html={project.content ?? ""} />
        </article>

        <!-- TOC Sidebar -->
        <aside class="hidden lg:block">
          <div class="sticky top-32">
            <TableOfContents toc={project.toc} />
          </div>
        </aside>
      </div>

      <!-- ── Related Projects ─────────────────────────── -->
      <div class="mx-auto mt-20 max-w-[960px] px-6">
        <div class="mb-14 h-[3px] bg-border"></div>

        <div class="mb-14">
          <RelatedCheatsheets
            tags={project.tags || []}
            title="Cheatsheets For This Project"
          />
        </div>

        {#if latestProjects.length > 0}
          <section class="space-y-8">
            <div class="flex items-center gap-3">
              <span
                class="px-2 py-0.5 text-[11px] font-black uppercase tracking-widest"
                style="border: 2px solid hsl(var(--border)); background: hsl(var(--foreground)); color: hsl(var(--background)); font-family: var(--font-mono)"
              >
                Explore More
              </span>
              <div class="h-[2px] flex-1 bg-border"></div>
            </div>

            <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
              {#each latestProjects as latestProject (latestProject.slug)}
                <a
                  href="/portfolio/{latestProject.slug}"
                  class="group block bg-card p-5 transition-all duration-150"
                  style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
                >
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span
                        class="bg-accent px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
                        style="border: 1.5px solid hsl(var(--border)); font-family: var(--font-mono)"
                      >
                        {latestProject.status}
                      </span>
                      <ExternalLink class="h-3.5 w-3.5 text-muted-foreground" />
                    </div>

                    <h3
                      class="line-clamp-2 font-black uppercase text-foreground"
                      style="font-family: var(--font-mono); font-size: 0.82rem"
                    >
                      {latestProject.title}
                    </h3>

                    {#if latestProject.excerpt}
                      <p
                        class="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground"
                        style="font-family: var(--font-mono)"
                      >
                        {latestProject.excerpt}
                      </p>
                    {/if}

                    <div class="flex flex-wrap gap-1.5 pt-1">
                      {#each (latestProject.tags ?? []).slice(0, 3) as tag (tag)}
                        <span
                          class="bg-accent px-2 py-0.5 text-[11px] font-black uppercase text-accent-foreground"
                          style="border: 1.5px solid hsl(var(--border)); font-family: var(--font-mono)"
                        >
                          {tag}
                        </span>
                      {/each}
                    </div>
                  </div>
                </a>
              {/each}
            </div>
          </section>
        {/if}

        <div class="mb-8 mt-12">
          <a
            href="/portfolio"
            class="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-black uppercase tracking-wider text-background transition-all"
            style="font-family: var(--font-mono); border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
          >
            <ArrowLeft class="h-4 w-4" />
            All Projects
          </a>
        </div>
      </div>
    </main>
  </Layout>
{/if}
