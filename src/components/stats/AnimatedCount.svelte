<script lang="ts">
  let { value, duration = 2000 }: { value: number | string; duration?: number } = $props();

  let count = $state(0);
  const target = $derived(
    typeof value === "string" ? parseFloat(value.replace(/,/g, "")) : value
  );

  $effect(() => {
    const end = target;
    let start = 0;
    const totalSteps = duration / 16;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        count = end;
        clearInterval(timer);
      } else {
        count = Math.floor(start);
      }
    }, 16);

    return () => clearInterval(timer);
  });
</script>

<span>{typeof value === "string" ? count.toLocaleString() : count}</span>
