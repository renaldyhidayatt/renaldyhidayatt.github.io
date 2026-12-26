<script lang="ts">
  import { onMount } from "svelte";

  onMount(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotionPreference = () => {
      root.dataset.motion = reducedMotion.matches ? "reduced" : "full";
    };

    // Only mark keyboard navigation after an actual Tab/Arrow press, so a
    // pointer click doesn't leave stale input-mode state on first paint.
    const markKeyboardNavigation = (event: KeyboardEvent) => {
      if (["Tab", "Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        root.dataset.input = "keyboard";
      }
    };

    const markPointerNavigation = () => {
      root.dataset.input = "pointer";
    };

    syncMotionPreference();

    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", syncMotionPreference);
    } else {
      reducedMotion.addListener(syncMotionPreference);
    }
    window.addEventListener("keydown", markKeyboardNavigation, { passive: true });
    window.addEventListener("pointerdown", markPointerNavigation, { passive: true });

    return () => {
      if (typeof reducedMotion.removeEventListener === "function") {
        reducedMotion.removeEventListener("change", syncMotionPreference);
      } else {
        reducedMotion.removeListener(syncMotionPreference);
      }
      window.removeEventListener("keydown", markKeyboardNavigation);
      window.removeEventListener("pointerdown", markPointerNavigation);
    };
  });
</script>
