<script lang="ts">
  import { BookMarked, Code2, FileText, Layers } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import { revealClass } from "@/data/home";

  let {
    projectCount,
    postCount,
    sheetCount,
  }: { projectCount: number; postCount: number; sheetCount: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.2, el: () => el });

  const stats = $derived([
    { label: "Projects & labs", value: projectCount, icon: Layers, to: "/portfolio" },
    { label: "Cheatsheets", value: sheetCount, icon: BookMarked, to: "/cheatsheet" },
    { label: "Long-form notes", value: postCount, icon: FileText, to: "/blog" },
    { label: "Core languages", value: 5, icon: Code2, to: "/about" },
  ]);
</script>

<div
  bind:this={el}
  class="grid grid-cols-2 gap-[2px] border-2 border-ink bg-ink shadow-retro lg:grid-cols-4 {revealClass(
    reveal.isVisible
  )}"
>
  {#each stats as stat (stat.label)}
    {const Icon = $derived(stat.icon)}
    {const display = $derived(
      stat.value >= 10 ? String(stat.value) : String(stat.value).padStart(2, "0")
    )}
    <a
      href="#{stat.to}"
      class="group relative flex flex-col bg-surface p-5 transition-colors duration-200 hover:bg-accent-light md:p-6"
    >
      <div class="flex items-start justify-between gap-2">
        <span
          class="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground"
        >
          {stat.label}
        </span>
        <Icon
          class="size-4 shrink-0 text-primary transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
        />
      </div>
      <span
        class="mt-3 text-3xl font-black leading-none tracking-tighter tabular-nums text-foreground md:text-4xl"
      >
        {display}
        <span class="text-primary">.</span>
      </span>
    </a>
  {/each}
</div>
