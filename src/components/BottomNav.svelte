<script lang="ts">
  import {
    House,
    FileText,
    BookmarkCheck,
    Briefcase,
    Award,
    User,
    Palette,
    Check,
    X,
  } from "@lucide/svelte";
  import { getTheme, setTheme, type Theme } from "@/lib/theme.svelte";
  import { router } from "@/lib/router.svelte";

  const themes = [
    { value: "light", label: "Light", color: "#ffffff", border: "#e5e5e5" },
    { value: "dark", label: "Dark", color: "#1a1b26", border: "#414868" },
  ] as const;

  let showThemeModal = $state(false);

  const isActive = (path: string) =>
    router.path === path ||
    (path === "/blog" && router.path.startsWith("/blog/")) ||
    (path === "/cheatsheet" && router.path.startsWith("/cheatsheet/")) ||
    (path === "/portfolio" && router.path.startsWith("/portfolio/"));

  const navItems = [
    { path: "/", icon: House, label: "Home" },
    { path: "/blog", icon: FileText, label: "Blog" },
    { path: "/cheatsheet", icon: BookmarkCheck, label: "Cheat" },
    { path: "/portfolio", icon: Briefcase, label: "Portfolio" },
    { path: "/sertifikat", icon: Award, label: "Sertifikat" },
    { path: "/about", icon: User, label: "About" },
  ];

  function chooseTheme(value: Theme) {
    setTheme(value);
    showThemeModal = false;
  }
</script>

<div class="md:hidden fixed bottom-6 left-4 right-4 z-50">
  <div class="retro-shadow mx-auto max-w-lg border-2 border-ink bg-surface">
    <div class="flex items-stretch justify-around gap-1 px-2 py-2">
      {#each navItems as item (item.path)}
        {const Icon = $derived(item.icon)}
        {const active = $derived(isActive(item.path))}
        <a
          href="#{item.path}"
          class="flex flex-1 flex-col items-center justify-center gap-1 border-2 px-2 py-2 transition-all duration-150 {active
            ? 'border-ink bg-badge text-badge-ink shadow-retro-sm'
            : 'border-transparent text-muted-foreground active:translate-y-0.5'}"
        >
          <Icon size={20} strokeWidth={active ? 2.5 : 2} />
          <span class="text-[10px] font-black uppercase tracking-wider">
            {item.label}
          </span>
        </a>
      {/each}
      <button
        onclick={() => (showThemeModal = true)}
        class="flex flex-1 flex-col items-center justify-center gap-1 border-2 border-transparent px-2 py-2 text-muted-foreground transition-all duration-150 active:translate-y-0.5"
      >
        <Palette size={20} strokeWidth={2} />
        <span class="text-[10px] font-black uppercase tracking-wider">
          Theme
        </span>
      </button>
    </div>
  </div>
</div>

{#if showThemeModal}
  <div class="md:hidden fixed inset-0 z-[60]">
    <button
      type="button"
      aria-label="Close theme selector"
      class="absolute inset-0 bg-black/50"
      onclick={() => (showThemeModal = false)}
    ></button>
    <div class="animate-slide-up absolute bottom-0 left-0 right-0 max-h-[75vh] border-t-2 border-ink bg-surface shadow-retro-lg flex flex-col">
      <div class="flex items-center justify-between border-b-2 border-ink px-5 py-4">
        <h3 class="text-base font-black uppercase tracking-wider">Select Theme</h3>
        <button
          onclick={() => (showThemeModal = false)}
          class="grid size-9 place-items-center border-2 border-ink bg-surface shadow-retro-sm transition-colors hover:bg-accent-light"
          aria-label="Close theme selector"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="space-y-2 overflow-y-auto px-4 py-4">
        {#each themes as t (t.value)}
          <button
            onclick={() => chooseTheme(t.value)}
            class="flex w-full items-center gap-4 border-2 px-4 py-3.5 text-left transition-all duration-150 {getTheme() ===
            t.value
              ? 'border-ink bg-accent-light text-foreground shadow-retro-sm'
              : 'border-transparent hover:bg-accent-light'}"
          >
            <span
              class="h-8 w-8 shrink-0 border-2 border-ink"
              style="background-color: {t.color}"
            ></span>
            <span class="flex-1 text-base font-bold">{t.label}</span>
            {#if getTheme() === t.value}
              <Check class="h-5 w-5 shrink-0" />
            {/if}
          </button>
        {/each}
      </div>
      <div class="h-6 shrink-0"></div>
    </div>
  </div>
{/if}
