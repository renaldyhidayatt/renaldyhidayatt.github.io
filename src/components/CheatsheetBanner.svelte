<script lang="ts">
  import { BookmarkCheck, ArrowRight } from "@lucide/svelte";
</script>

<a
  href="#/cheatsheet"
  class="group inline-flex items-center gap-3 border-2 border-ink bg-badge px-4 py-2 font-mono shadow-retro-sm transition-all hover:-translate-y-0.5 hover:shadow-retro"
>
  <BookmarkCheck class="h-4 w-4 text-badge-ink" />
  <span class="text-[10px] font-black uppercase tracking-widest text-badge-ink">
    Cheatsheet
  </span>
  <span class="hidden text-[10px] font-mono text-badge-ink/70 sm:inline">
    pinned versions &middot; verified snippets
  </span>
  <ArrowRight class="h-3.5 w-3.5 text-badge-ink transition-transform group-hover:translate-x-0.5" />
</a>
