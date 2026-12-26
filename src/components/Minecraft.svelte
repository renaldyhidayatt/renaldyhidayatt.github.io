<script lang="ts">
  let { class: className = "", size = 35, ...rest }: { class?: string; size?: number | string } = $props();
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 200 200"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
  width={size}
  height={size}
  class={className}
  {...rest}
>
  <rect x="70" y="30" width="60" height="50" rx="10" fill="black" />
  <rect x="80" y="55" width="40" height="15" fill="white" />
  <circle cx="85" cy="45" r="5" fill="white" />
  <circle cx="115" cy="45" r="5" fill="white" />
  <rect x="65" y="10" width="10" height="20" fill="black" />
  <rect x="125" y="10" width="10" height="20" fill="black" />
  <rect x="70" y="80" width="60" height="50" rx="8" fill="black" />
  <rect x="80" y="90" width="40" height="10" fill="white" />
  <rect x="80" y="110" width="40" height="5" fill="white" />
  <rect x="50" y="85" width="20" height="40" rx="5" fill="black" />
  <rect x="130" y="85" width="20" height="40" rx="5" fill="black" />
  <rect x="75" y="130" width="20" height="40" fill="black" />
  <rect x="105" y="130" width="20" height="40" fill="black" />
  <rect x="75" y="170" width="20" height="10" fill="black" />
  <rect x="105" y="170" width="20" height="10" fill="black" />
</svg>
