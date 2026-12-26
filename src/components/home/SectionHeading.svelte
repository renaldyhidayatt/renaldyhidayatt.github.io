<script lang="ts">
  import type { Snippet } from "svelte";
  import { ArrowUpRight } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import { revealClass } from "@/data/home";

  let {
    eyebrow,
    description,
    action,
    children,
  }: {
    eyebrow: string;
    description?: string;
    action?: { to: string; label: string };
    children?: Snippet;
  } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.2, el: () => el });
</script>

<div
  bind:this={el}
  class="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between {revealClass(
    reveal.isVisible
  )}"
>
  <div class="max-w-2xl">
    <span class="retro-badge mb-3 inline-flex">{eyebrow}</span>
    <h2 class="text-3xl font-black leading-[1.02] tracking-[-0.04em] text-foreground md:text-5xl">
      {@render children?.()}
    </h2>
    {#if description}
      <p class="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
        {description}
      </p>
    {/if}
  </div>

  {#if action}
    <a
      href="#{action.to}"
      class="group inline-flex shrink-0 items-center gap-2 self-start font-mono text-[11px] font-black uppercase tracking-[0.16em] text-foreground md:self-auto"
    >
      <span
        class="border-b-2 border-ink pb-1 transition-colors duration-200 group-hover:border-primary group-hover:text-primary"
      >
        {action.label}
      </span>
      <ArrowUpRight
        class="size-4 text-primary transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  {/if}
</div>
