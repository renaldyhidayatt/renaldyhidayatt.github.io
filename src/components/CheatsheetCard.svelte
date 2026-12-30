<script lang="ts">
  import { Calendar, Flame } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import type { Cheatsheet } from "@/utils/content";

  let { sheet, index }: { sheet: Cheatsheet; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.1, el: () => el });

  const dateLabel = $derived(
    new Date(sheet.updated_at ?? sheet.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    })
  );
</script>

<div
  bind:this={el}
  class="group h-full transform-gpu transition-[transform,opacity] duration-500 {reveal.isVisible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'}"
  style="transition-delay: {(index % 4) * 80}ms"
>
  <a href="/cheatsheet/{sheet.slug}" class="relative block h-full">
    <article
      class="retro-card relative flex h-full flex-col justify-between overflow-hidden p-5"
    >
      <div class="relative flex flex-1 flex-col">
        <div class="mb-4 flex flex-wrap items-center gap-2">
          {#if sheet.version}
            <span
              class="border-2 border-ink bg-primary px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-primary-foreground shadow-retro-sm"
            >
              {sheet.version}
            </span>
          {/if}
          {#if sheet.status === "verified"}
            <span
              class="inline-flex items-center gap-1 border-2 border-ink bg-secondary px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-secondary-foreground shadow-retro-sm"
            >
              <Flame class="h-2.5 w-2.5" />
              Verified
            </span>
          {/if}
        </div>

        <div class="mb-4 space-y-2">
          <h2
            class="text-lg font-black leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary"
          >
            {sheet.title}
          </h2>
          <p class="line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
            {sheet.description}
          </p>
        </div>

        {#if Array.isArray(sheet.tags) && sheet.tags.length > 0}
          <div class="mb-4 flex flex-wrap gap-1.5">
            {#each sheet.tags.slice(0, 4) as tag (tag)}
              <span
                class="border border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-badge-ink"
              >
                {tag}
              </span>
            {/each}
          </div>
        {/if}

        <div class="mt-auto flex items-center justify-between border-t-2 border-ink pt-3">
          <div
            class="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
          >
            <Calendar class="h-3.5 w-3.5" />
            <time datetime={sheet.updated_at ?? sheet.date}>
              {dateLabel}
            </time>
          </div>
          <span
            class="text-xs font-black uppercase text-primary transition-transform group-hover:translate-x-0.5"
          >
            Open &rarr;
          </span>
        </div>
      </div>
    </article>
  </a>
</div>
