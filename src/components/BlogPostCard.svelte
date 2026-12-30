<script lang="ts">
  import { Calendar, Clock } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import type { BlogPost } from "@/utils/content";

  let { post, index }: { post: BlogPost; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.1, el: () => el });

  const dateLabel = $derived(
    new Date(post.updated_at ?? post.date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  );
</script>

<div
  bind:this={el}
  class="group h-full transform-gpu transition-[transform,opacity] duration-500 {reveal.isVisible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'}"
  style="transition-delay: {(index % 4) * 80}ms"
>
  <a href="/blog/{post.slug}" class="relative block h-full">
    <article
      class="retro-card relative flex h-full flex-col justify-between overflow-hidden p-6"
    >
      <div class="relative flex flex-1 flex-col">
        <div class="mb-5 flex flex-wrap items-center gap-2">
          {#each Array.isArray(post.tags) ? post.tags.slice(0, 3) : [] as tag (tag)}
            <span
              class="border border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase tracking-wider text-badge-ink shadow-retro-sm"
            >
              {tag}
            </span>
          {/each}
          <div
            class="ml-auto flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
          >
            <Clock class="h-3.5 w-3.5" />
            {post.readTime || "5 min"} read
          </div>
        </div>

        <div class="mb-5 space-y-2">
          <h2
            class="text-lg font-black leading-snug tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary"
          >
            {post.title}
          </h2>
          <p class="line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
            {post.excerpt}
          </p>
        </div>

        <div class="mt-auto flex items-center justify-between border-t-2 border-ink pt-3">
          <div
            class="flex items-center gap-2 text-[11px] font-black uppercase tracking-wider text-muted-foreground"
          >
            <Calendar class="h-3.5 w-3.5" />
            {#if post.updated_at && post.updated_at !== post.created_at}
              <span
                class="bg-primary px-1.5 py-0.5 font-black uppercase tracking-wider text-primary-foreground"
              >
                Updated
              </span>
            {/if}
            <time datetime={post.updated_at ?? post.date} title={post.updated_reason}>
              {dateLabel}
            </time>
          </div>
          <span
            class="text-xs font-black uppercase text-primary transition-transform group-hover:translate-x-0.5"
          >
            Read &rarr;
          </span>
        </div>
      </div>
    </article>
  </a>
</div>
