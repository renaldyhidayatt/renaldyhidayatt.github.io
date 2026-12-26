<script lang="ts">
  import { onMount } from "svelte";

  let progress = $state(0);

  onMount(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        progress = Math.min((scrollTop / docHeight) * 100, 100);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  });
</script>

<div class="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent">
  <div
    class="h-full bg-linear-to-r from-primary to-primary/60 transition-[width] duration-150 ease-out"
    style="width: {progress}%"
  ></div>
</div>
