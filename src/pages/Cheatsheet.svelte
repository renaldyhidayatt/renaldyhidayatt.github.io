<script lang="ts">
  import Layout from "@/components/Layout.svelte";
  import { getCheatsheetsSync } from "@/utils/mdx";
  import type { Cheatsheet } from "@/utils/content";
  import {
    Search,
    BookMarked,
    Tag,
    ArrowRight,
    FileCode2,
    ChevronLeft,
    ChevronRight,
  } from "@lucide/svelte";
  import CheatsheetCard from "@/components/CheatsheetCard.svelte";

  const ITEMS_PER_PAGE = 8; // Match blog & portfolio: 4 columns
  const PAGE_GROUP_SIZE = 5;

  let sheets = $state<Cheatsheet[]>(getCheatsheetsSync());
  const isLoading = false;
  let searchTerm = $state("");
  let selectedTags = $state<string[]>([]);
  let page = $state(1);

  const allTags = $derived.by(() => {
    const counts = new Map<string, number>();
    sheets.forEach((s) =>
      (s.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1))
    );
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map((e) => e[0]);
  });

  function toggleTag(tag: string) {
    selectedTags = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
  }

  const filtered = $derived.by(() => {
    const q = searchTerm.toLowerCase();
    return sheets.filter((sheet) => {
      const haystack = [
        sheet.title,
        sheet.description,
        sheet.version || "",
        (sheet.tags || []).join(" "),
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = !q || haystack.includes(q);
      const matchesTags =
        selectedTags.length === 0 ||
        (sheet.tags || []).some((t) => selectedTags.includes(t));
      return matchesSearch && matchesTags;
    });
  });

  const totalPages = $derived(Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = $derived(
    filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)
  );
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

  // filters changed -> back to the first page
  $effect(() => {
    void searchTerm;
    void selectedTags;
    page = 1;
  });

  // keep the page valid after the result count changes (e.g. a tag is removed)
  $effect(() => {
    if (totalPages > 0 && page > totalPages) page = totalPages;
  });
</script>

{#if isLoading}
  <Layout>
    <div class="mx-auto max-w-6xl py-20">
      <div class="flex min-h-[50vh] items-center justify-center">
        <div
          class="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary"
        ></div>
      </div>
    </div>
  </Layout>
{:else}
  <Layout maxWidth="w-full">
    <div class="w-full py-12 font-mono md:px-12 md:py-16 lg:px-16">
      <header class="mb-14 space-y-8">
        <div class="animate-slide-up space-y-4">
          <div class="retro-badge inline-flex items-center gap-2">
            <BookMarked class="h-3.5 w-3.5" />
            Reference Desk
          </div>
          <h1
            class="text-4xl font-black leading-[1.1] tracking-tight text-foreground md:text-6xl"
          >
            The <span class="italic text-primary">Cheatsheet</span>
          </h1>
          <p
            class="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base"
          >
            Version-pinned backend reference notes — copy-ready snippets, lookup tables, and
            pitfalls I've already hit. Rewritten whenever I forget, not every time I publish
            an article.
          </p>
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
            placeholder="Search topics, versions, or tags... (e.g. kafka, grpc, postgres)"
            bind:value={searchTerm}
            class="w-full border-2 border-ink bg-surface py-2.5 pl-11 pr-4 font-mono text-base text-foreground shadow-retro-sm transition-all placeholder:text-muted-foreground focus:shadow-retro focus:outline-hidden md:text-sm"
          />
        </div>

        {#if allTags.length > 0}
          <div
            class="-mx-1 mt-4 flex animate-fade-in items-center gap-2 overflow-x-auto px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-x-visible sm:pb-0 [&::-webkit-scrollbar]:hidden"
            style="animation-delay: 0.3s"
          >
            <span
              class="mr-1 inline-flex shrink-0 items-center gap-1 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
            >
              <Tag class="h-3 w-3" />
              Filter tags:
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
        {/if}
      </header>

      <section class="animate-fade-in" style="animation-delay: 0.4s">
        {#if filtered.length === 0}
          <div class="retro-card border-2 border-ink px-8 py-16 text-left shadow-retro">
            <h3 class="mb-2 text-xl font-black text-foreground">No sheets found</h3>
            <p class="text-sm text-muted-foreground">
              Try a different keyword — or check back later, new cheatsheets are on the way.
            </p>
          </div>
        {:else}
          <div
            class="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {#each paginated as sheet, index (sheet.slug)}
              <CheatsheetCard {sheet} {index} />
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

      <section class="mt-16 animate-fade-in" style="animation-delay: 0.5s">
        <div class="retro-card border-2 border-ink p-6 shadow-retro md:p-8">
          <div class="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div class="space-y-2">
              <div class="retro-badge inline-flex items-center gap-2">
                <FileCode2 class="h-3.5 w-3.5" />
                How it works
              </div>
              <h2 class="text-xl font-black text-foreground">
                Blog explains <em class="text-primary">why</em>, cheatsheets remember{" "}
                <em class="text-primary">how</em>.
              </h2>
              <p
                class="max-w-2xl text-xs leading-relaxed text-muted-foreground md:text-sm"
              >
                Every sheet pins its version at the top. If that version no longer matches what
                I run, the sheet is marked stale — rather than quietly rewritten.
              </p>
            </div>
            <a
              href="/blog"
              class="inline-flex shrink-0 items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-black uppercase tracking-wider text-background transition-all hover:-translate-y-0.5"
              style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
            >
              Read the Blog
              <ArrowRight class="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  </Layout>
{/if}
