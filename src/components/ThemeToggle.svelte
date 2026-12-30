<script lang="ts">
  import { Palette, Check } from "@lucide/svelte";
  import { onMount } from "svelte";
  import { getTheme, setTheme, type Theme } from "@/lib/theme.svelte";

  const themes = [
    { value: "light", label: "Light", color: "#ffffff", border: "#e5e5e5" },
    { value: "dark", label: "Dark", color: "#1a1b26", border: "#414868" },
  ] as const;

  let open = $state(false);
  // Mount the list after hydration so server/client markup matches regardless
  // of the locally saved theme.
  let mounted = $state(false);
  let ref: HTMLDivElement | undefined = $state();

  onMount(() => {
    mounted = true;
  });

  $effect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref && !ref.contains(e.target as Node)) {
        open = false;
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  });

  function selectTheme(value: Theme) {
    setTheme(value);
    open = false;
  }
</script>

<div class="relative" bind:this={ref}>
  <button
    onclick={() => (open = !open)}
    aria-label="Change theme"
    class="grid size-10 place-items-center border-2 border-ink bg-surface shadow-retro-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-accent-light hover:shadow-retro active:translate-y-0 active:shadow-retro-sm"
  >
    <Palette class="h-5 w-5 text-foreground" />
  </button>
  <div
    class="absolute right-0 z-50 mt-3 w-64 border-2 border-ink bg-surface shadow-retro transition-all duration-150 {open
      ? 'translate-y-0 opacity-100'
      : 'pointer-events-none -translate-y-1 opacity-0'}"
  >
    {#if mounted}
      <div class="max-h-[400px] overflow-y-auto p-2">
        <div class="px-3 py-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground">
          Select Theme
        </div>
        {#each themes as t (t.value)}
          <button
            onclick={() => selectTheme(t.value)}
            class="mb-1 flex w-full items-center gap-3 border-2 px-3 py-2.5 text-left transition-all duration-150 {getTheme() ===
            t.value
              ? 'border-ink bg-accent-light text-foreground shadow-retro-sm'
              : 'border-transparent hover:bg-accent-light'}"
          >
            <span
              class="h-6 w-6 shrink-0 border-2 border-ink"
              style="background-color: {t.color}"
            ></span>
            <span class="flex-1 text-sm font-bold">{t.label}</span>
            {#if getTheme() === t.value}
              <Check class="h-4 w-4" />
            {/if}
          </button>
        {/each}
      </div>
    {/if}
  </div>
</div>
