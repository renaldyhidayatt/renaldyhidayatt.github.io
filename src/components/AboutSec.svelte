<script lang="ts">
  import type { Snippet } from "svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";

  let {
    title,
    badge,
    delay = "0s",
    children,
  }: { title: string; badge?: string; delay?: string; children?: Snippet } = $props();

  let el: HTMLElement | undefined = $state();
  const reveal = useReveal({ el: () => el });
</script>

<section
  bind:this={el}
  class="space-y-6 transition-all duration-700 {reveal.isVisible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-12 opacity-0'}"
  style="transition-delay: {delay}"
>
  <div class="flex flex-wrap items-center gap-3">
    <span class="inline-block size-4 border-2 border-ink bg-badge shadow-retro-sm"></span>
    <h2 class="text-xl font-black tracking-tighter text-foreground md:text-2xl">
      {title}
    </h2>
    {#if badge}
      <span
        class="border-2 border-ink bg-badge px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-badge-ink shadow-retro-sm"
      >
        {badge}
      </span>
    {/if}
  </div>
  <div class="pl-2 md:pl-7">{@render children?.()}</div>
</section>
