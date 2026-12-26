<script lang="ts">
  import { Terminal } from "@lucide/svelte";
</script>

<div
  class="pointer-events-none absolute -right-4 -top-8 z-30 hidden size-24 place-items-center md:grid lg:-right-7 lg:-top-9"
  aria-hidden="true"
>
  <div
    class="absolute inset-0 rounded-full border-2 border-ink bg-badge"
    style="box-shadow: 4px 4px 0 var(--shadow)"
  ></div>
  <svg
    viewBox="0 0 100 100"
    class="absolute inset-0 size-full animate-[spin_18s_linear_infinite] fill-[var(--badge-ink)]"
  >
    <defs>
      <path
        id="hero-stamp-path"
        d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
      ></path>
    </defs>
    <text style="font-size: 8.4px; font-weight: 800; letter-spacing: 1.25px;">
      <textPath href="#hero-stamp-path">
        OPEN TO WORK • BACKEND ENGINEER •
      </textPath>
    </text>
  </svg>
  <Terminal class="relative size-6 text-badge-ink" />
</div>
