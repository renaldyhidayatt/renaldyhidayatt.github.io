<script lang="ts">
  import { onMount } from "svelte";
  import ThemeToggle from "./ThemeToggle.svelte";
  import MinecraftIcon from "./Minecraft.svelte";
  import { router } from "@/lib/router.svelte";

  let isVisible = $state(true);

  onMount(() => {
    let lastScrollY = 0;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        isVisible = false;
      } else {
        isVisible = true;
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  });

  const isActive = (path: string) =>
    router.path === path ||
    (path === "/blog" && router.path.startsWith("/blog/")) ||
    (path === "/cheatsheet" && router.path.startsWith("/cheatsheet/")) ||
    (path === "/portfolio" && router.path.startsWith("/portfolio/"));

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/blog", label: "Blog" },
    { path: "/cheatsheet", label: "Cheatsheet" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/sertifikat", label: "Certificates" },
    { path: "/about", label: "About" },
  ];
</script>

<nav
  class="hidden md:block sticky top-0 z-50 border-b-2 border-ink bg-surface transition-transform duration-300 {isVisible
    ? 'translate-y-0'
    : '-translate-y-full'}"
  style="box-shadow: 0 4px 0 var(--shadow)"
>
  <div class="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
    <!-- Brand / Logo -->
    <a href="/" class="group flex items-center gap-3" aria-label="Home">
      <span class="grid size-9 place-items-center border-2 border-ink bg-badge shadow-retro-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:-rotate-3">
        <MinecraftIcon class="size-7" />
      </span>
      <span class="flex items-center gap-2">
        <span class="text-xl font-black tracking-tighter text-foreground">
          RH<span class="text-primary">.</span>
        </span>
        <!-- Live status dot -->
        <span class="relative flex size-2">
          <span class="absolute inline-flex h-full w-full animate-ping bg-secondary opacity-60"></span>
          <span class="relative inline-flex h-2 w-2 border border-ink bg-secondary"></span>
        </span>
      </span>
    </a>

    <!-- Navigation Items -->
    <div class="flex items-center gap-1 lg:gap-2">
      {#each navItems as item (item.path)}
        {const active = $derived(isActive(item.path))}
        <a
          href={item.path}
          class="border-2 px-2.5 py-1.5 text-xs font-black uppercase tracking-wider transition-all duration-150 xl:px-4 {active
            ? '-translate-y-0.5 border-ink bg-badge text-badge-ink shadow-retro-sm'
            : 'border-transparent text-muted-foreground hover:border-ink hover:bg-accent-light hover:text-foreground'}"
        >
          {item.label}
        </a>
      {/each}
    </div>

    <div class="flex items-center gap-3">
      <ThemeToggle />
    </div>
  </div>
</nav>
