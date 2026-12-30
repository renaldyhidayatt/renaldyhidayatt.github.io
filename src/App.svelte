<script lang="ts">
  import { setContext, untrack } from "svelte";
  import Index from "./pages/Index.svelte";
  import { router } from "./lib/router.svelte";
  import { PRERENDER_KEY } from "./lib/prerender";
  import { applyRouteMeta } from "./lib/head";

  let { prerender = false }: { prerender?: boolean } = $props();
  setContext(PRERENDER_KEY, untrack(() => prerender));

  $effect(() => {
    applyRouteMeta(router.path);
  });

  type RouteMatch =
    | { type: "index" }
    | { type: "page"; loader: () => Promise<any>; props: Record<string, any> };

  function resolveRoute(path: string): RouteMatch {
    if (path === "/") return { type: "index" };
    if (path === "/blog") {
      return { type: "page", loader: () => import("./pages/Blog.svelte"), props: {} };
    }
    if (path.startsWith("/blog/")) {
      const slug = decodeURIComponent(path.slice("/blog/".length));
      return {
        type: "page",
        loader: () => import("./pages/BlogPost.svelte"),
        props: { slug },
      };
    }
    if (path === "/cheatsheet") {
      return { type: "page", loader: () => import("./pages/Cheatsheet.svelte"), props: {} };
    }
    if (path.startsWith("/cheatsheet/")) {
      const slug = decodeURIComponent(path.slice("/cheatsheet/".length));
      return {
        type: "page",
        loader: () => import("./pages/CheatsheetDoc.svelte"),
        props: { slug },
      };
    }
    if (path === "/portfolio") {
      return { type: "page", loader: () => import("./pages/Portfolio.svelte"), props: {} };
    }
    if (path.startsWith("/portfolio/")) {
      const slug = decodeURIComponent(path.slice("/portfolio/".length));
      return {
        type: "page",
        loader: () => import("./pages/PortfolioProject.svelte"),
        props: { slug },
      };
    }
    if (path === "/about") {
      return { type: "page", loader: () => import("./pages/About.svelte"), props: {} };
    }
    if (path === "/sertifikat") {
      return { type: "page", loader: () => import("./pages/Sertifikat.svelte"), props: {} };
    }
    if (path.startsWith("/sertifikat/")) {
      const slug = decodeURIComponent(path.slice("/sertifikat/".length));
      return {
        type: "page",
        loader: () => import("./pages/SertifikatDetail.svelte"),
        props: { slug },
      };
    }
    if (path === "/stats") {
      return { type: "page", loader: () => import("./pages/Stats.svelte"), props: {} };
    }
    return { type: "page", loader: () => import("./pages/NotFound.svelte"), props: {} };
  }

  const route = $derived(resolveRoute(router.path));
</script>

{#if route.type === "index"}
  <Index />
{:else}
  {#key router.path}
    {#await route.loader()}
      <div
        class="flex min-h-screen items-center justify-center bg-background text-foreground"
        role="status"
        aria-live="polite"
      >
        <span class="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
          Loading…
        </span>
      </div>
    {:then mod}
      {const Page = $derived(mod.default)}
      <Page {...route.props} />
    {:catch error}
      <div
        class="flex min-h-screen items-center justify-center bg-background px-6 text-foreground"
        role="alert"
      >
        <p class="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Failed to load page{error ? `: ${error}` : ""}
        </p>
      </div>
    {/await}
  {/key}
{/if}
