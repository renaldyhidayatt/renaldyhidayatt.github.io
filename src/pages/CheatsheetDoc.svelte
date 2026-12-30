<script lang="ts">
  import { onMount } from "svelte";
  import Layout from "@/components/Layout.svelte";
  import MDXContent from "@/components/MDXContent.svelte";
  import ReadingProgress from "@/components/ReadingProgress.svelte";
  import TableOfContents from "@/components/TableOfContents.svelte";
  import { getCheatsheet, getCheatsheets } from "@/utils/mdx";
  import type { Cheatsheet } from "@/utils/content";
  import {
    Calendar,
    ArrowLeft,
    Flame,
    Tag,
    BookMarked,
    Layers,
  } from "@lucide/svelte";

  let {
    slug,
    initialSheet,
    initialAll,
  }: {
    slug: string;
    initialSheet?: Cheatsheet | null;
    initialAll?: Cheatsheet[];
  } = $props();

  // svelte-ignore state_referenced_locally
  let sheet = $state<Cheatsheet | null>(initialSheet ?? null);
  // svelte-ignore state_referenced_locally
  let allSheets = $state<Cheatsheet[]>(initialAll ?? []);
  // svelte-ignore state_referenced_locally
  let isLoading = $state(initialSheet === undefined);
  // svelte-ignore state_referenced_locally
  let error = $state<unknown>(initialSheet === null ? new Error("Not found") : null);

  onMount(async () => {
    if (initialSheet !== undefined) return;
    try {
      const [s, all] = await Promise.all([getCheatsheet(slug), getCheatsheets()]);
      if (!s) {
        error = new Error("Not found");
      } else {
        sheet = s;
      }
      allSheets = all;
    } catch (err) {
      error = err;
    } finally {
      isLoading = false;
    }
  });

  const siblings = $derived.by(() => {
    if (!sheet) return [];
    const wanted = new Set((sheet.tags || []).map((t) => t.toLowerCase()));
    return allSheets
      .filter((s) => s.slug !== sheet!.slug)
      .map((s) => ({
        s,
        overlap: (s.tags || []).filter((t) => wanted.has(t.toLowerCase())).length,
      }))
      .filter((x) => x.overlap > 0)
      .sort((a, b) => b.overlap - a.overlap)
      .slice(0, 3)
      .map((x) => x.s);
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
          <p class="text-sm font-medium text-muted-foreground">Loading sheet...</p>
        </div>
      </div>
    </main>
  </Layout>
{:else if error || !sheet}
  <Layout>
    <main class="mx-auto max-w-[720px] px-6 py-20">
      <div class="flex min-h-[60vh] items-center justify-center">
        <div class="space-y-6 text-center">
          <div class="text-6xl">🗒️</div>
          <div class="space-y-2">
            <h1 class="text-2xl font-bold text-foreground">Sheet Not Found</h1>
            <p class="text-sm text-muted-foreground">
              The cheatsheet you're looking for doesn't exist or has moved.
            </p>
          </div>
          <a
            href="/cheatsheet"
            class="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft class="h-4 w-4" />
            Back to Cheatsheet
          </a>
        </div>
      </div>
    </main>
  </Layout>
{:else}
  <Layout maxWidth="max-w-screen-2xl">
    <ReadingProgress />
    <main class="pb-20 md:pb-0">
      <!-- ── Header ──────────────────────────────────────────── -->
      <div class="mx-auto max-w-screen-xl px-6 pt-12">
        <div class="max-w-[720px]">
          <a
            href="/cheatsheet"
            class="group mb-10 inline-flex items-center gap-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft class="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Cheatsheet
          </a>

          <header class="space-y-5 pb-10">
            <div class="flex flex-wrap gap-2">
              {#if sheet.version}
                <span
                  class="border-2 border-border bg-primary px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-primary-foreground"
                  style="box-shadow: 2px 2px 0 hsl(var(--border))"
                >
                  {sheet.version}
                </span>
              {/if}
              {#if sheet.status === "verified"}
                <span
                  class="inline-flex items-center gap-1.5 border-2 border-border bg-secondary px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-secondary-foreground"
                  style="box-shadow: 2px 2px 0 hsl(var(--border))"
                >
                  <Flame class="h-3 w-3" />
                  Verified Snippet
                </span>
              {/if}
            </div>

            <h1
              class="text-4xl font-black leading-[1.1] tracking-tight text-foreground md:text-5xl"
            >
              {sheet.title}
            </h1>

            <p class="text-sm leading-relaxed text-muted-foreground md:text-base">
              {sheet.description}
            </p>

            {#if Array.isArray(sheet.tags) && sheet.tags.length > 0}
              <div class="flex flex-wrap items-center gap-2 pt-1">
                <span
                  class="inline-flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
                >
                  <Tag class="h-3 w-3" />
                  Tags:
                </span>
                {#each sheet.tags as tag (tag)}
                  <span
                    class="border-2 border-border bg-accent px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
                  >
                    {tag}
                  </span>
                {/each}
              </div>
            {/if}

            <div
              class="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[13px] font-medium text-muted-foreground"
            >
              <div class="flex items-center gap-1.5">
                <Calendar class="h-3.5 w-3.5" />
                <time datetime={sheet.updated_at ?? sheet.date}>
                  {new Date(sheet.updated_at ?? sheet.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
            </div>
          </header>

          <div class="mt-10 h-[3px] bg-border"></div>
        </div>
      </div>

      <!-- ── Body & TOC ──────────────────────────────────────── -->
      <div
        class="mx-auto mt-12 grid max-w-screen-xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_280px] lg:gap-24 xl:gap-32"
      >
        <article class="w-full max-w-[720px]">
          <MDXContent html={sheet.content ?? ""} />
        </article>

        <aside class="hidden lg:block">
          <div class="sticky top-32">
            <TableOfContents toc={sheet.toc} />
          </div>
        </aside>
      </div>

      <!-- ── Related sheets ───────────────────────────────────── -->
      {#if siblings.length > 0}
        <div class="mx-auto mt-20 max-w-[960px] px-6">
          <div class="mb-14 h-[3px] bg-border"></div>

          <section class="space-y-8">
            <div class="flex items-center gap-3">
              <span
                class="px-2 py-0.5 text-[11px] font-black uppercase tracking-widest"
                style="border: 2px solid hsl(var(--border)); background: hsl(var(--foreground)); color: hsl(var(--background))"
              >
                <span class="inline-flex items-center gap-1.5">
                  <Layers class="h-3 w-3" />
                  Related Sheets
                </span>
              </span>
              <div class="h-[2px] flex-1 bg-border"></div>
            </div>

            <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
              {#each siblings as s (s.slug)}
                <a
                  href="/cheatsheet/{s.slug}"
                  class="group block bg-card p-5 transition-all duration-150 hover:-translate-y-0.5"
                  style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
                >
                  <div class="space-y-3">
                    {#if s.version}
                      <span
                        class="inline-block bg-primary px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-primary-foreground"
                      >
                        {s.version}
                      </span>
                    {/if}
                    <h3
                      class="line-clamp-2 font-black uppercase text-foreground"
                      style="font-family: var(--font-mono); font-size: 0.85rem"
                    >
                      {s.title}
                    </h3>
                    <p
                      class="line-clamp-3 text-[12px] leading-relaxed text-muted-foreground"
                      style="font-family: var(--font-mono)"
                    >
                      {s.description}
                    </p>
                  </div>
                </a>
              {/each}
            </div>
          </section>
        </div>
      {/if}

      <div class="mx-auto mb-8 mt-12 max-w-[960px] px-6">
        <a
          href="/cheatsheet"
          class="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-black uppercase tracking-wider text-background transition-all"
          style="font-family: var(--font-mono); border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
        >
          <BookMarked class="h-4 w-4" />
          All Cheatsheets
        </a>
      </div>
    </main>
  </Layout>
{/if}
