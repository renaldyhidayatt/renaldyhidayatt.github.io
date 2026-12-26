<script lang="ts">
  import { useReveal } from "@/hooks/use-reveal.svelte";

  let {
    lang,
    value,
    percentage,
    index,
  }: { lang: string; value: number; percentage: number; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ el: () => el });
</script>

<div
  bind:this={el}
  class="transform-gpu space-y-3 transition-[transform,opacity] duration-700 {reveal.isVisible
    ? 'translate-x-0 opacity-100'
    : '-translate-x-8 opacity-0'}"
  style="transition-delay: {index * 50}ms; will-change: transform, opacity;"
>
  <div class="flex items-end justify-between">
    <div class="flex items-center gap-2">
      <div class="h-2 w-2 rounded-full bg-primary"></div>
      <span class="text-sm font-black uppercase tracking-tighter text-foreground">
        {lang}
      </span>
    </div>
    <span class="text-xs font-bold tabular-nums text-muted-foreground">
      {value.toLocaleString()} chars
    </span>
  </div>
  <div
    class="h-3 w-full overflow-hidden rounded-full border border-border/40 bg-accent/30 p-[2px]"
  >
    <div
      class="relative h-full overflow-hidden rounded-full bg-linear-to-r from-primary via-primary/80 to-primary transition-all duration-1000 ease-out"
      style="width: {reveal.isVisible ? `${percentage}%` : '0%'}"
    >
      <div
        class="absolute inset-0 animate-shimmer bg-white/20"
        style="background-size: 200% 100%"
      ></div>
    </div>
  </div>
</div>
