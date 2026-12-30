<script lang="ts">
  import type { Component } from "svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import AnimatedCount from "./AnimatedCount.svelte";

  let {
    icon,
    label,
    value,
    gradient,
    index,
  }: {
    icon: Component;
    label: string;
    value: number | string;
    gradient: string;
    index: number;
  } = $props();

  const Icon = $derived(icon);
  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ el: () => el });
</script>

<div
  bind:this={el}
  class="glass group relative transform-gpu rounded-3xl border border-border/50 p-5 shadow-2xl shadow-primary/5 transition-[transform,opacity] duration-700 hover:border-primary/50 sm:p-8 {reveal.isVisible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'}"
  style="transition-delay: {index * 100}ms; will-change: transform, opacity;"
>
  <div
    class="absolute inset-0 bg-linear-to-br {gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100"
  ></div>
  <div class="relative flex h-full flex-col space-y-4">
    <div class="flex items-center justify-between">
      <span class="text-xs font-black uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <div
        class="rounded-xl bg-primary/10 p-2 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground"
      >
        <Icon class="h-5 w-5" />
      </div>
    </div>
    <div class="text-4xl font-black tabular-nums tracking-tighter text-foreground md:text-5xl">
      <AnimatedCount {value} />
    </div>
    <div class="absolute -bottom-1 -right-1 opacity-5 transition-opacity group-hover:opacity-10">
      <Icon class="h-24 w-24" />
    </div>
  </div>
</div>
