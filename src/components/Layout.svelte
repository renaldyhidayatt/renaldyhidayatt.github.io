<script lang="ts">
  import { getContext, type Snippet } from "svelte";
  import Navbar from "./Navbar.svelte";
  import Footer from "./Footer.svelte";
  import BottomNav from "./BottomNav.svelte";
  import DeferredMount from "./DeferredMount.svelte";
  import { PRERENDER_KEY } from "@/lib/prerender";

  let {
    children,
    maxWidth = "max-w-4xl",
  }: { children?: Snippet; maxWidth?: string } = $props();

  const isPrerender = getContext<boolean>(PRERENDER_KEY);
</script>

<div class="min-h-screen bg-background text-foreground selection:bg-accent">
  <Navbar />
  <main class="{maxWidth} mx-auto px-6 pb-20 md:pb-0">
    {@render children?.()}
  </main>
  {#if !isPrerender}
    <DeferredMount className="content-auto" minHeight={320}>
      <Footer />
    </DeferredMount>
  {/if}
  <BottomNav />
</div>
