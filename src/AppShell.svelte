<script lang="ts">
  import GlobalInteractionLayer from "./components/GlobalInteractionLayer.svelte";
  import ScrollProgress from "./components/ScrollProgress.svelte";
  import App from "./App.svelte";
  import BootHandoff from "./components/BootHandoff.svelte";
  import { onMount } from "svelte";
  import { applyTheme, getTheme } from "./lib/theme.svelte";
  import { installLinkInterception } from "./lib/router.svelte";

  $effect(() => {
    applyTheme(getTheme());
  });

  onMount(() => installLinkInterception());
</script>

<svelte:boundary onerror={(error) => console.error("Application render error", error)}>
  <GlobalInteractionLayer />
  <ScrollProgress />
  <App />
  <BootHandoff />

  {#snippet failed()}
    <main class="flex min-h-screen items-center justify-center px-6">
      <section class="retro-card w-full max-w-xl p-8 text-center" role="alert">
        <p class="retro-badge mx-auto mb-5">runtime recovery mode</p>
        <h1 class="mb-3 text-2xl font-black tracking-tight">
          The interface hit an unexpected state.
        </h1>
        <p class="mb-6 text-sm text-muted-foreground">
          Refresh the app to recover the latest portfolio shell. Your route and saved theme are preserved.
        </p>
        <button type="button" onclick={() => window.location.reload()} class="retro-btn">
          Reload application
        </button>
      </section>
    </main>
  {/snippet}
</svelte:boundary>
