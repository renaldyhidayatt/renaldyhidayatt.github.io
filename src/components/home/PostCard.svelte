<script lang="ts">
  import { ArrowRight, Calendar, Clock } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import type { BlogPost } from "@/utils/content";
  import { formatMonthDayYear, revealClass } from "@/data/home";

  let { post, index }: { post: BlogPost; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.08, el: () => el });
  const readTime = $derived(post.readTime?.trim() || "5 min read");
  const dateLabel = $derived(formatMonthDayYear(post.date));
</script>

<div bind:this={el} class={revealClass(reveal.isVisible)} style="transition-delay: {index * 70}ms">
  <a href="#/blog/{post.slug}" class="group block">
    <article
      class="relative overflow-hidden border-2 border-ink bg-surface p-5 shadow-retro-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-retro md:p-6"
    >
      <span
        aria-hidden="true"
        class="absolute inset-y-0 left-0 w-1.5 origin-top scale-y-0 bg-badge transition-transform duration-300 group-hover:scale-y-100"
      ></span>

      <div class="flex items-center gap-2">
        <span class="font-mono text-[10px] font-black tracking-widest text-muted-foreground">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span class="h-px flex-1 bg-ink/20"></span>
        <span class="flex flex-wrap justify-end gap-1.5">
          {#each (post.tags ?? []).slice(0, 2) as tag (tag)}
            <span
              class="border border-ink bg-surface-secondary px-1.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider text-foreground transition-colors duration-200 group-hover:bg-accent-light"
            >
              {tag}
            </span>
          {/each}
        </span>
      </div>

      <h3
        class="mt-3 line-clamp-2 text-xl font-black leading-tight tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary md:text-2xl"
      >
        {post.title}
      </h3>

      <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {post.excerpt}
      </p>

      <div class="mt-4 flex items-center justify-between gap-3 border-t-2 border-ink pt-4">
        <div
          class="flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
        >
          <time datetime={post.date} class="flex items-center gap-1.5">
            <Calendar class="size-3.5" />
            {dateLabel}
          </time>
          <span class="hidden items-center gap-1.5 sm:flex">
            <Clock class="size-3.5" />
            {readTime}
          </span>
        </div>
        <span
          class="flex shrink-0 items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-primary"
        >
          Read
          <ArrowRight
            class="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
          />
        </span>
      </div>
    </article>
  </a>
</div>
