<script lang="ts">
  import { BookmarkCheck, Flame } from "@lucide/svelte";
  import { relatedCheatsheets } from "@/utils/mdx";

  let {
    tags = [],
    title = "Related Cheatsheets",
    limit = 3,
  }: {
    tags?: string[];
    title?: string;
    limit?: number;
  } = $props();

  const sheets = $derived(relatedCheatsheets(tags, limit));
</script>

{#if sheets.length > 0}
  <section class="space-y-8">
    <div class="flex items-center gap-3">
      <span
        class="text-[10px] font-black uppercase tracking-widest px-2 py-0.5"
        style="border: 2px solid hsl(var(--border)); background: hsl(var(--primary)); color: hsl(var(--primary-foreground));"
      >
        <span class="inline-flex items-center gap-1.5">
          <BookmarkCheck class="w-3 h-3" />
          {title}
        </span>
      </span>
      <div class="h-[2px] flex-1 bg-border"></div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      {#each sheets as sheet (sheet.slug)}
        <a
          href="#/cheatsheet/{sheet.slug}"
          class="group block p-5 bg-card transition-all duration-150 hover:-translate-y-0.5"
          style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border));"
        >
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-1.5">
              {#if sheet.version}
                <span
                  class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-primary text-primary-foreground"
                  style="border: 1.5px solid hsl(var(--border)); font-family: var(--font-mono);"
                >
                  {sheet.version}
                </span>
              {/if}
              {#if sheet.status === "verified"}
                <span
                  class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-secondary text-secondary-foreground inline-flex items-center gap-1"
                  style="border: 1.5px solid hsl(var(--border)); font-family: var(--font-mono);"
                >
                  <Flame class="w-2.5 h-2.5" />
                  Verified
                </span>
              {/if}
            </div>

            <h3
              class="text-base font-black text-foreground line-clamp-2 uppercase group-hover:text-primary transition-colors"
              style="font-family: var(--font-mono); font-size: 0.82rem;"
            >
              {sheet.title}
            </h3>

            <p
              class="text-[12px] text-muted-foreground line-clamp-3 leading-relaxed"
              style="font-family: var(--font-mono);"
            >
              {sheet.description}
            </p>
          </div>
        </a>
      {/each}
    </div>
  </section>
{/if}
