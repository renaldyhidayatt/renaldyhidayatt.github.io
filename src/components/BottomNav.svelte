<script lang="ts">
  import {
    House,
    FileText,
    Briefcase,
    User,
    Palette,
    Check,
    X,
    Ellipsis,
    BookmarkCheck,
    Award,
  } from "@lucide/svelte";
  import { getTheme, setTheme, type Theme } from "@/lib/theme.svelte";
  import { router } from "@/lib/router.svelte";

  const themes = [
    { value: "light", label: "Light", color: "#ffffff", border: "#e5e5e5" },
    { value: "dark", label: "Dark", color: "#1a1b26", border: "#414868" },
  ] as const;

  let showMenu = $state(false);

  const isActive = (path: string) =>
    router.path === path ||
    (path === "/blog" && router.path.startsWith("/blog/")) ||
    (path === "/portfolio" && router.path.startsWith("/portfolio/"));

  const isMoreActive = $derived(
    router.path.startsWith("/cheatsheet") || router.path.startsWith("/sertifikat")
  );

  const navItems = [
    { path: "/", icon: House, label: "Home" },
    { path: "/blog", icon: FileText, label: "Blog" },
    { path: "/portfolio", icon: Briefcase, label: "Work" },
    { path: "/about", icon: User, label: "About" },
  ];

  const moreLinks = [
    { path: "/cheatsheet", icon: BookmarkCheck, label: "Cheatsheet" },
    { path: "/sertifikat", icon: Award, label: "Certificates" },
  ];

  function chooseTheme(value: Theme) {
    setTheme(value);
    showMenu = false;
  }
</script>

<div
  class="fixed bottom-0 left-0 right-0 z-50 px-2 md:hidden"
  style="padding-bottom: calc(0.75rem + env(safe-area-inset-bottom))"
>
  <div class="retro-shadow mx-auto max-w-lg border-2 border-ink bg-surface">
    <div class="flex items-stretch justify-around gap-1 px-1.5 py-1.5">
      {#each navItems as item (item.path)}
        {const Icon = $derived(item.icon)}
        {const active = $derived(isActive(item.path))}
        <a
          href={item.path}
          aria-label={item.label === "Work" ? "Portfolio" : undefined}
          class="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 border-2 px-0 py-1.5 transition-all duration-150 sm:px-1 {active
            ? 'border-ink bg-badge text-badge-ink shadow-retro-sm'
            : 'border-transparent text-muted-foreground active:translate-y-0.5'}"
        >
          <Icon size={20} strokeWidth={active ? 2.5 : 2} />
          <span class="max-w-full whitespace-nowrap text-[11px] font-black uppercase tracking-tight">
            {item.label}
          </span>
        </a>
      {/each}
      <button
        type="button"
        onclick={() => (showMenu = true)}
        aria-label="More navigation and theme"
        aria-haspopup="dialog"
        aria-expanded={showMenu}
        class="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 border-2 px-0 py-1.5 transition-all duration-150 sm:px-1 {isMoreActive
          ? 'border-ink bg-badge text-badge-ink shadow-retro-sm'
          : 'border-transparent text-muted-foreground active:translate-y-0.5'}"
      >
        <Ellipsis size={20} strokeWidth={isMoreActive ? 2.5 : 2} />
        <span class="max-w-full whitespace-nowrap text-[11px] font-black uppercase tracking-tight">
          More
        </span>
      </button>
    </div>
  </div>
</div>

{#if showMenu}
  <div
    class="fixed inset-0 z-[60] md:hidden"
    role="dialog"
    aria-modal="true"
    aria-label="Navigation and theme"
  >
    <button
      type="button"
      aria-label="Close menu"
      class="absolute inset-0 bg-black/50"
      onclick={() => (showMenu = false)}
    ></button>
    <div
      class="animate-slide-up absolute bottom-0 left-0 right-0 flex max-h-[80vh] flex-col border-t-2 border-ink bg-surface shadow-retro-lg"
      style="padding-bottom: env(safe-area-inset-bottom)"
    >
      <div class="flex items-center justify-between border-b-2 border-ink px-5 py-4">
        <h3 class="text-base font-black uppercase tracking-wider">Menu</h3>
        <button
          type="button"
          onclick={() => (showMenu = false)}
          class="grid size-9 place-items-center border-2 border-ink bg-surface shadow-retro-sm transition-colors hover:bg-accent-light"
          aria-label="Close menu"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="space-y-5 overflow-y-auto px-4 py-4">
        <div class="space-y-2">
          <p class="px-1 font-mono text-[11px] font-black uppercase tracking-widest text-muted-foreground">
            Browse
          </p>
          {#each moreLinks as link (link.path)}
            {const Icon = $derived(link.icon)}
            {const active = $derived(
              router.path === link.path || router.path.startsWith(link.path + "/")
            )}
            <a
              href={link.path}
              onclick={() => (showMenu = false)}
              class="flex items-center gap-4 border-2 px-4 py-3 text-left transition-all duration-150 {active
                ? 'border-ink bg-accent-light text-foreground shadow-retro-sm'
                : 'border-transparent hover:bg-accent-light'}"
            >
              <span
                class="grid size-9 shrink-0 place-items-center border-2 border-ink bg-badge text-badge-ink shadow-retro-sm"
              >
                <Icon class="h-4 w-4" />
              </span>
              <span class="flex-1 text-base font-bold">{link.label}</span>
              {#if active}
                <Check class="h-5 w-5 shrink-0" />
              {/if}
            </a>
          {/each}
        </div>

        <div class="space-y-2">
          <p class="px-1 font-mono text-[11px] font-black uppercase tracking-widest text-muted-foreground">
            Theme
          </p>
          {#each themes as t (t.value)}
            <button
              type="button"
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
      </div>
    </div>
  </div>
{/if}
