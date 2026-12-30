<script lang="ts">
  import { Calendar } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import type { PortfolioProject } from "@/utils/content";

  let { project, index }: { project: PortfolioProject; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.1, el: () => el });

  const dateLabel = $derived(
    new Date(project.updated_at ?? project.date).toLocaleDateString("en-US", {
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
  <a href="/portfolio/{project.slug}" class="relative block h-full">
    <article
      class="retro-card relative flex h-full flex-col justify-between overflow-hidden p-5"
    >
      <!-- Image Section -->
      {#if project.image}
        <div
          class="relative mb-5 aspect-[16/10] overflow-hidden border-2 border-ink bg-muted shadow-retro-sm"
        >
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            decoding="async"
            class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <!-- Tags on Image Corner -->
          <div class="absolute bottom-2 left-2 flex flex-wrap gap-1.5">
            {#each Array.isArray(project.tags) ? project.tags.slice(0, 3) : [] as tag (tag)}
              <span
                class="border border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-badge-ink shadow-retro-sm"
              >
                {tag}
              </span>
            {/each}
          </div>
        </div>
      {/if}

      <!-- Content Section -->
      <div class="relative flex flex-1 flex-col">
        <div class="mb-5 space-y-2">
          <h2
            class="text-lg font-black leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary"
          >
            {project.title}
          </h2>
          <p class="line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
            {project.excerpt}
          </p>
        </div>

        <div class="mt-auto flex items-center justify-between border-t-2 border-ink pt-3">
          <div
            class="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
          >
            <Calendar class="h-3.5 w-3.5" />
            {#if project.updated_at && project.updated_at !== project.created_at}
              <span
                class="bg-primary px-1.5 py-0.5 font-black uppercase tracking-wider text-primary-foreground"
              >
                Updated
              </span>
            {/if}
            <time datetime={project.updated_at ?? project.date} title={project.updated_reason}>
              {dateLabel}
            </time>
          </div>
          <span
            class="text-xs font-black uppercase text-primary transition-transform group-hover:translate-x-0.5"
          >
            View &rarr;
          </span>
        </div>
      </div>
    </article>
  </a>
</div>
