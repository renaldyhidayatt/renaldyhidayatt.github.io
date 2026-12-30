<script lang="ts">
  import { setContext } from "svelte";
  import { PRERENDER_KEY } from "./lib/prerender";
  import Index from "./pages/Index.svelte";
  import Blog from "./pages/Blog.svelte";
  import BlogPost from "./pages/BlogPost.svelte";
  import Portfolio from "./pages/Portfolio.svelte";
  import PortfolioProject from "./pages/PortfolioProject.svelte";
  import Cheatsheet from "./pages/Cheatsheet.svelte";
  import CheatsheetDoc from "./pages/CheatsheetDoc.svelte";
  import Sertifikat from "./pages/Sertifikat.svelte";
  import SertifikatDetail from "./pages/SertifikatDetail.svelte";
  import About from "./pages/About.svelte";
  import Stats from "./pages/Stats.svelte";
  import NotFound from "./pages/NotFound.svelte";

  let { route }: { route: any } = $props();

  setContext(PRERENDER_KEY, true);
</script>

{#if route.page === "index"}
  <Index />
{:else if route.page === "blog"}
  <Blog />
{:else if route.page === "blogPost"}
  <BlogPost
    slug={route.props.slug}
    initialPost={route.props.initialPost}
    initialAll={route.props.initialAll}
  />
{:else if route.page === "portfolio"}
  <Portfolio />
{:else if route.page === "portfolioProject"}
  <PortfolioProject
    slug={route.props.slug}
    initialProject={route.props.initialProject}
    initialAll={route.props.initialAll}
  />
{:else if route.page === "cheatsheet"}
  <Cheatsheet />
{:else if route.page === "cheatsheetDoc"}
  <CheatsheetDoc
    slug={route.props.slug}
    initialSheet={route.props.initialSheet}
    initialAll={route.props.initialAll}
  />
{:else if route.page === "sertifikat"}
  <Sertifikat />
{:else if route.page === "sertifikatDetail"}
  <SertifikatDetail slug={route.props.slug} />
{:else if route.page === "about"}
  <About />
{:else if route.page === "stats"}
  <Stats />
{:else}
  <NotFound />
{/if}
