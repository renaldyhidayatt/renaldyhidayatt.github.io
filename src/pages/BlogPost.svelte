<script lang="ts">
  import { onMount } from "svelte";
  import Layout from "@/components/Layout.svelte";
  import MDXContent from "@/components/MDXContent.svelte";
  import ReadingProgress from "@/components/ReadingProgress.svelte";
  import TableOfContents from "@/components/TableOfContents.svelte";
  import RelatedCheatsheets from "@/components/RelatedCheatsheets.svelte";
  import { getBlogPost, getBlogPosts } from "@/utils/mdx";
  import type { BlogPost } from "@/utils/content";
  import { Calendar, Clock, ArrowLeft } from "@lucide/svelte";

  let {
    slug,
    initialPost,
    initialAll,
  }: {
    slug: string;
    initialPost?: BlogPost | null;
    initialAll?: BlogPost[];
  } = $props();

  // svelte-ignore state_referenced_locally
  let post = $state<BlogPost | null>(initialPost ?? null);
  // svelte-ignore state_referenced_locally
  let allPosts = $state<BlogPost[]>(initialAll ?? []);
  // svelte-ignore state_referenced_locally
  let isLoading = $state(initialPost === undefined);
  // svelte-ignore state_referenced_locally
  let error = $state<unknown>(initialPost === null ? new Error("Not found") : null);

  onMount(async () => {
    if (initialPost !== undefined) return;
    try {
      const [p, all] = await Promise.all([getBlogPost(slug), getBlogPosts()]);
      if (!p) {
        error = new Error("Not found");
      } else {
        post = p;
      }
      allPosts = all;
    } catch (err) {
      error = err;
    } finally {
      isLoading = false;
    }
  });

  const randomPosts = $derived.by(() => {
    if (!post || allPosts.length === 0) return [];
    const otherPosts = allPosts.filter((p) => p.slug !== slug);
    return [...otherPosts].sort(() => Math.random() - 0.5).slice(0, 3);
  });
</script>

{#if isLoading}
  <Layout>
    <main class="mx-auto max-w-[720px] px-6 py-20">
      <div class="flex min-h-[60vh] items-center justify-center">
        <div class="space-y-4 text-center">
          <div
            class="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent"
          ></div>
          <p class="text-sm font-medium text-muted-foreground">Loading article...</p>
        </div>
      </div>
    </main>
  </Layout>
{:else if error || !post}
  <Layout>
    <main class="mx-auto max-w-[720px] px-6 py-20">
      <div class="flex min-h-[60vh] items-center justify-center">
        <div class="space-y-6 text-center">
          <div class="text-6xl">📄</div>
          <div class="space-y-2">
            <h1 class="text-2xl font-bold text-foreground">Article Not Found</h1>
            <p class="text-sm text-muted-foreground">
              The article you're looking for doesn't exist or has been moved.
            </p>
          </div>
          <a
            href="/blog"
            class="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <ArrowLeft class="h-4 w-4" />
            Back to Blog
          </a>
        </div>
      </div>
    </main>
  </Layout>
{:else}
  <Layout maxWidth="max-w-screen-2xl">
    <ReadingProgress />
    <main class="pb-20 md:pb-0">
      <!-- ── Article Header ──────────────────────────────── -->
      <div class="mx-auto max-w-screen-xl px-6 pt-12">
        <div class="max-w-[720px]">
          <a
            href="/blog"
            class="group mb-10 inline-flex items-center gap-2 text-[13px] font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft class="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to Blog
          </a>

          <header class="space-y-5 pb-10">
            <!-- Tags -->
            {#if (post.tags?.length ?? 0) > 0}
              <div class="flex flex-wrap gap-2">
                {#each post.tags ?? [] as tag (tag)}
                  <span
                    class="border-2 border-border bg-accent px-2.5 py-1 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
                    style="box-shadow: 2px 2px 0 hsl(var(--border))"
                  >
                    {tag}
                  </span>
                {/each}
              </div>
            {/if}

            <!-- Title -->
            <h1
              class="text-4xl font-black leading-[1.1] tracking-tight text-foreground md:text-5xl"
            >
              {post.title}
            </h1>

            <!-- Meta row -->
            <div
              class="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-muted-foreground"
            >
              <div class="flex items-center gap-1.5">
                <Calendar class="h-3.5 w-3.5" />
                <time datetime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
              {#if post.readTime}
                <div class="flex items-center gap-1.5">
                  <Clock class="h-3.5 w-3.5" />
                  <span>{post.readTime}</span>
                </div>
              {/if}
            </div>
          </header>

          <!-- Divider -->
          <div class="mt-10 h-[3px] bg-border"></div>
        </div>
      </div>

      <!-- ── Article Body & TOC ────────────────────────── -->
      <div
        class="mx-auto mt-12 grid max-w-screen-xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1fr_280px] lg:gap-24 xl:gap-32"
      >
        <article class="w-full max-w-[720px] space-y-12">
          <!-- Hero Image -->
          {#if post.image}
            <div
              class="relative w-full overflow-hidden"
              style="border: 2px solid hsl(var(--border)); box-shadow: 5px 5px 0 hsl(var(--border))"
            >
              <img src={post.image} alt={post.title} class="block h-auto w-full" />
            </div>
          {/if}
          <MDXContent html={post.content ?? ""} />
        </article>

        <!-- TOC Sidebar -->
        <aside class="hidden lg:block">
          <div class="sticky top-32">
            <TableOfContents toc={post.toc} />
          </div>
        </aside>
      </div>

      <!-- ── Related Articles ─────────────────────────── -->
      <div class="mx-auto mt-20 max-w-[960px] px-6">
        <div class="mb-14 h-[3px] bg-border"></div>

        <div class="mb-14">
          <RelatedCheatsheets tags={post.tags || []} />
        </div>

        {#if randomPosts.length > 0}
          <section class="space-y-8">
            <div class="flex items-center gap-3">
              <span
                class="px-2 py-0.5 text-[11px] font-black uppercase tracking-widest"
                style="border: 2px solid hsl(var(--border)); background: hsl(var(--foreground)); color: hsl(var(--background))"
              >
                Continue Reading
              </span>
              <div class="h-[2px] flex-1 bg-border"></div>
            </div>

            <div class="grid grid-cols-1 gap-5 md:grid-cols-3">
              {#each randomPosts as randomPost (randomPost.slug)}
                <a
                  href="/blog/{randomPost.slug}"
                  class="group block bg-card p-5 transition-all duration-150"
                  style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
                >
                  <div class="space-y-3">
                    {#if (randomPost.tags?.length ?? 0) > 0}
                      <div class="flex flex-wrap gap-1.5">
                        {#each (randomPost.tags ?? []).slice(0, 2) as tag (tag)}
                          <span
                            class="bg-accent px-2 py-0.5 text-[11px] font-black uppercase tracking-wider text-accent-foreground"
                            style="border: 1.5px solid hsl(var(--border))"
                          >
                            {tag}
                          </span>
                        {/each}
                      </div>
                    {/if}

                    <h3
                      class="line-clamp-2 font-black uppercase text-foreground"
                      style="font-family: var(--font-mono); font-size: 0.85rem"
                    >
                      {randomPost.title}
                    </h3>

                    {#if randomPost.excerpt}
                      <p
                        class="line-clamp-2 text-[12px] leading-relaxed text-muted-foreground"
                        style="font-family: var(--font-mono)"
                      >
                        {randomPost.excerpt}
                      </p>
                    {/if}

                    <div
                      class="flex items-center gap-1.5 text-[11px] text-muted-foreground"
                      style="font-family: var(--font-mono)"
                    >
                      <Calendar class="h-3 w-3" />
                      <time datetime={randomPost.date}>
                        {new Date(randomPost.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </time>
                    </div>
                  </div>
                </a>
              {/each}
            </div>
          </section>
        {/if}

        <div class="mb-8 mt-12">
          <a
            href="/blog"
            class="inline-flex items-center gap-2 bg-foreground px-5 py-2.5 text-sm font-black uppercase tracking-wider text-background transition-all"
            style="font-family: var(--font-mono); border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border))"
          >
            <ArrowLeft class="h-4 w-4" />
            All Articles
          </a>
        </div>
      </div>
    </main>
  </Layout>
{/if}
