<script lang="ts">
  import { ArrowUpRight } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import { chipClass, revealClass, type FocusArea } from "@/data/home";

  let { area, index }: { area: FocusArea; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.08, el: () => el });
  const Icon = $derived(area.icon);
</script>

<div
  bind:this={el}
  class="h-full {revealClass(reveal.isVisible)}"
  style="transition-delay: {(index % 2) * 90}ms"
>
  <a href="#{area.to}" class="group block h-full">
    <article
      class="relative flex h-full flex-col overflow-hidden border-2 border-ink bg-surface p-6 shadow-retro-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-retro"
    >
      <span
        class="absolute right-0 top-0 border-b-2 border-l-2 border-ink bg-surface-secondary px-2.5 py-1 font-mono text-[10px] font-black tracking-widest text-muted-foreground"
      >
        {area.number}
      </span>

      <div
        class="mb-5 grid size-12 place-items-center border-2 border-ink bg-accent-light shadow-retro-sm transition-transform duration-200 group-hover:-rotate-6"
      >
        <Icon class="size-5 text-foreground" />
      </div>

      <h3
        class="max-w-[85%] text-xl font-black leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary"
      >
        {area.title}
      </h3>

      <p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
        {area.description}
      </p>

      <div class="mt-5 flex flex-wrap gap-1.5">
        {#each area.tags as tag (tag)}
          <span class={chipClass}>{tag}</span>
        {/each}
      </div>

      <div
        class="mt-5 flex items-center gap-1.5 border-t-2 border-ink pt-4 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-primary"
      >
        Explore
        <ArrowUpRight
          class="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </article>
  </a>
</div>
