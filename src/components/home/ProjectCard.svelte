<script lang="ts">
  import { ArrowRight, Calendar } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import type { PortfolioProject } from "@/utils/content";
  import {
    FEATURED_IMAGE_SIZES,
    FEATURED_IMAGE_SRCSET,
    chipClass,
    formatMonthYear,
    revealClass,
  } from "@/data/home";

  let { project, index }: { project: PortfolioProject; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.08, el: () => el });
  const dateLabel = $derived(formatMonthYear(project.updated_at ?? project.date));
</script>

<div
  bind:this={el}
  class="h-full {revealClass(reveal.isVisible)}"
  style="transition-delay: {index * 110}ms"
>
  <a href="/portfolio/{project.slug}" class="group block h-full">
    <article
      class="flex h-full flex-col overflow-hidden border-2 border-ink bg-surface shadow-retro-sm transition-all duration-200 hover:-translate-y-1.5 hover:shadow-retro"
    >
      <div class="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-muted">
        {#if project.image}
          <picture class="block h-full w-full">
            {#if FEATURED_IMAGE_SRCSET[project.slug]}
              <source
                type="image/webp"
                srcset={FEATURED_IMAGE_SRCSET[project.slug]}
                sizes={FEATURED_IMAGE_SIZES}
              />
            {/if}
            <img
              src={project.image}
              alt={project.title}
              width="1600"
              height="1000"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
          </picture>
        {:else}
          <div
            class="grid h-full w-full place-items-center bg-accent-light font-mono text-xs uppercase tracking-widest text-muted-foreground"
          >
            case study
          </div>
        {/if}
        <span
          class="absolute left-3 top-3 border-2 border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-badge-ink shadow-retro-sm"
        >
          Case study
        </span>
        <span
          class="absolute bottom-3 right-3 border-2 border-ink bg-surface px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-foreground shadow-retro-sm"
        >
          0{index + 1} / 03
        </span>
      </div>

      <div class="flex flex-1 flex-col p-5">
        <div class="flex flex-wrap gap-1.5">
          {#each (project.tags ?? []).slice(0, 3) as tag (tag)}
            <span class={chipClass}>{tag}</span>
          {/each}
        </div>

        <h3
          class="mt-3 line-clamp-2 text-lg font-black leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary"
        >
          {project.title}
        </h3>

        <p class="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
          {project.excerpt}
        </p>

        <div class="mt-auto pt-5">
          <div class="flex items-center justify-between border-t-2 border-ink pt-4">
            <time
              datetime={project.updated_at ?? project.date}
              class="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
            >
              <Calendar class="size-3.5" />
              {dateLabel}
            </time>
            <span
              class="flex items-center gap-1.5 font-mono text-[11px] font-black uppercase tracking-[0.16em] text-primary"
            >
              Open
              <ArrowRight
                class="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  </a>
</div>
