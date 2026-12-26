<script lang="ts">
  import type { Snippet } from "svelte";

  let {
    children,
    rootMargin = "120px 0px",
    minHeight = 120,
    className = "",
  }: {
    children?: Snippet;
    /** How far before entering the viewport the content should mount. */
    rootMargin?: string;
    /** Small placeholder height while waiting (prevents scroll anchoring jumps). */
    minHeight?: number;
    className?: string;
  } = $props();

  function isPrerendered(): boolean {
    if (typeof window === "undefined") return true;
    return document.getElementById("root")?.hasAttribute("data-prerendered") ?? false;
  }

  // Prerendered HTML ships with all content mounted; keep it mounted on hydration.
  let shown = $state(isPrerendered());
  let el: HTMLDivElement | undefined = $state();

  $effect(() => {
    if (shown) return;
    const node = el;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      shown = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          shown = true;
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  });
</script>

<div
  bind:this={el}
  class={className}
  style={shown ? undefined : `min-height: ${minHeight}px`}
>
  {#if shown}
    {@render children?.()}
  {/if}
</div>
