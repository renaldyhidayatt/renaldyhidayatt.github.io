<script lang="ts">
  import { onMount } from "svelte";

  /**
   * Solid brutalist bar pinned to the top edge.
   * Starts at 0 and updates on the first scroll/resize — no mount-time layout read.
   */
  let progress = $state(0);

  onMount(() => {
    let frame = 0;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? window.scrollY / scrollable : 0;
      progress = Math.min(Math.max(next, 0), 1);
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  });
</script>

<div class="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[6px]" aria-hidden="true">
  <div
    class="h-full origin-left overflow-hidden bg-badge transition-transform duration-100 ease-out"
    style="transform: scaleX({progress}); box-shadow: 0 3px 0 var(--shadow); will-change: transform;"
  >
    <div class="boot-stripes h-full w-full opacity-30"></div>
  </div>
</div>
