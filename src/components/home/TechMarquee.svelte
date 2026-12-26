<script lang="ts">
  import { TICKER_ITEMS } from "@/data/home";
</script>

<div
  class="marquee-group relative -mx-6 overflow-hidden border-b-2 border-ink bg-surface py-3.5"
  aria-hidden="true"
  style="content-visibility: auto; contain-intrinsic-size: auto 54px;"
>
  <div class="flex w-max animate-marquee">
    {#each [0, 1] as copy (copy)}
      <div class="flex shrink-0 items-center gap-6 pr-6">
        {#each TICKER_ITEMS as item (`${copy}-${item}`)}
          <span
            class="flex items-center gap-6 whitespace-nowrap font-mono text-[11px] font-black uppercase tracking-[0.22em] text-foreground"
          >
            <span>{item}</span>
            <span class="text-xs text-badge">✦</span>
          </span>
        {/each}
      </div>
    {/each}
  </div>
</div>
