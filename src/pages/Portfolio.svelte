<script lang="ts">
  import Layout from "@/components/Layout.svelte";
  import { getPortfolioProjectsSync } from "@/utils/mdx";
  import type { PortfolioProject } from "@/utils/content";
  import { Search, ChevronLeft, ChevronRight } from "@lucide/svelte";
  import CheatsheetBanner from "@/components/CheatsheetBanner.svelte";
  import PortfolioCard from "@/components/PortfolioCard.svelte";

  const ITEMS_PER_PAGE = 8; // Load more items to fill 4 columns nicely
  const PAGE_GROUP_SIZE = 5;

  let projects = $state<PortfolioProject[]>(getPortfolioProjectsSync());
  const isLoading = false;
  let searchTerm = $state("");
  let selectedTags = $state<string[]>([]);
  let page = $state(1);

  const allTags = $derived.by(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) =>
      (p.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1))
    );
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map((e) => e[0]);
  });

  function toggleTag(tag: string) {
    selectedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
  }

  const filteredProjects = $derived.by(() => {
    const q = searchTerm.toLowerCase();
    return projects.filter((p) => {
      const title = p?.title?.toLowerCase() || "";
      const excerpt = p?.excerpt?.toLowerCase() || "";
      const matchesSearch = !q || title.includes(q) || excerpt.includes(q);
      const matchesTags =
        selectedTags.length === 0 ||
        (p.tags || []).some((t) => selectedTags.includes(t));
      return matchesSearch && matchesTags;
    });
  });

  const totalPages = $derived(Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const paginatedProjects = $derived.by(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  });
  const startPage = $derived(
    Math.floor((page - 1) / PAGE_GROUP_SIZE) * PAGE_GROUP_SIZE + 1
  );
  const endPage = $derived(Math.min(startPage + PAGE_GROUP_SIZE - 1, totalPages));
  const pageNumbers = $derived(
    Array.from({ length: Math.max(0, endPage - startPage + 1) }, (_, i) => startPage + i)
  );

  function handlePrev() {
    if (page > 1) page -= 1;
  }
  function handleNext() {
    if (page < totalPages) page += 1;
  }
</script>

{#if isLoading}
  <Layout>
    <div class="mx-auto max-w-6xl py-20">
      <div class="flex min-h-[50vh] items-center justify-center">
        <div class="relative">
          <div class="h-16 w-16 rounded-full border-4 border-primary/20"></div>
          <div
            class="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent"
          ></div>
        </div>
      </div>
    </div>
  </Layout>
{:else}
  <Layout maxWidth="w-full">
    <div class="w-full py-12 font-mono md:px-12 md:py-16 lg:px-16">
      <header class="mb-14 space-y-8">
        <div class="animate-slide-up space-y-4">
          <div class="retro-badge inline-flex items-center gap-2">
            <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-foreground"></span>
            Portfolio
          </div>
          <h1
            class="text-4xl font-black leading-[1.1] tracking-tight text-foreground md:text-6xl"
          >
            Selected <span class="italic text-primary">Projects</span>
          </h1>
          <p
            class="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            A curation of backend services, systems experiments, and independent projects I've
            built and studied.
          </p>
          <div class="pt-2">
            <CheatsheetBanner />
          </div>
        </div>

        <div
          class="group relative w-full max-w-xl animate-fade-in"
          style="animation-delay: 0.2s"
        >
          <Search
            class="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-foreground"
          />
          <input
            type="text"
            placeholder="Discover projects by tech stack or keyword..."
            bind:value={searchTerm}
            oninput={() => (page = 1)}
            class="w-full border-2 border-ink bg-surface py-2.5 pl-11 pr-4 font-mono text-base text-foreground shadow-retro-sm transition-all placeholder:text-muted-foreground focus:shadow-retro focus:outline-hidden md:text-sm"
          />
        </div>

        <div
          class="-mx-1 mt-4 flex animate-fade-in items-center gap-2 overflow-x-auto px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-x-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
          style="animation-delay: 0.3s"
        >
          <span
            class="mr-1 shrink-0 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
          >
            Filter tag:
          </span>
          {#each allTags as tag (tag)}
            {const active = $derived(selectedTags.includes(tag))}
            <button
              type="button"
              onclick={() => toggleTag(tag)}
              class="shrink-0 border-2 border-ink px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-wider transition-all {active
                ? 'bg-badge text-badge-ink shadow-retro -translate-y-0.5'
                : 'bg-surface text-foreground shadow-retro-sm hover:bg-accent-light hover:shadow-retro hover:-translate-y-0.5'}"
            >
              {tag}
            </button>
          {/each}
          {#if selectedTags.length > 0}
            <button
              type="button"
              onclick={() => (selectedTags = [])}
              class="shrink-0 border-2 border-ink bg-surface px-2.5 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-muted-foreground hover:bg-accent-light"
            >
              Clear ✕
            </button>
          {/if}
        </div>
      </header>

      <section class="animate-fade-in" style="animation-delay: 0.4s">
        {#if paginatedProjects.length === 0}
          <div class="retro-card border-2 border-ink px-8 py-16 text-left shadow-retro">
            <h3 class="mb-2 text-xl font-black text-foreground">No projects found</h3>
            <p class="text-sm text-muted-foreground">
              Try adjusting your search keywords.
            </p>
          </div>
        {:else}
          <div
            class="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {#each paginatedProjects as project, index (project.slug)}
              <PortfolioCard {project} {index} />
            {/each}
          </div>
        {/if}

        {#if totalPages > 1}
          <footer
            class="mt-16 flex animate-fade-in items-center justify-center gap-2 font-mono"
            style="animation-delay: 0.4s"
          >
            <button
              type="button"
              onclick={handlePrev}
              disabled={page === 1}
              aria-label="Previous page"
              class="border-2 border-ink bg-surface p-3 text-foreground shadow-retro-sm transition-all hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-retro active:translate-y-0 disabled:pointer-events-none disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronLeft class="h-5 w-5" />
            </button>

            <div class="hidden items-center gap-2 sm:flex">
              {#each pageNumbers as num (num)}
                <button
                  type="button"
                  onclick={() => (page = num)}
                  aria-current={page === num ? "page" : undefined}
                  class="flex h-11 w-11 items-center justify-center border-2 border-ink font-mono text-sm font-black transition-all {page ===
                  num
                    ? 'bg-badge text-badge-ink shadow-retro -translate-y-0.5'
                    : 'bg-surface text-foreground shadow-retro-sm hover:bg-accent-light hover:shadow-retro hover:-translate-y-0.5 active:translate-y-0'}"
                >
                  {num}
                </button>
              {/each}
            </div>
            <span
              class="min-w-16 text-center font-mono text-sm font-black uppercase tracking-wider text-muted-foreground sm:hidden"
              aria-live="polite"
            >
              {page} / {totalPages}
            </span>

            <button
              type="button"
              onclick={handleNext}
              disabled={page === totalPages}
              aria-label="Next page"
              class="border-2 border-ink bg-surface p-3 text-foreground shadow-retro-sm transition-all hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-retro active:translate-y-0 disabled:pointer-events-none disabled:opacity-30 disabled:shadow-none"
            >
              <ChevronRight class="h-5 w-5" />
            </button>
          </footer>
        {/if}
      </section>
    </div>
  </Layout>
{/if}
