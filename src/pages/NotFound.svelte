<script lang="ts">
  import { House, Search, FileQuestionMark } from "@lucide/svelte";
  import Layout from "@/components/Layout.svelte";
  import { useNoindex } from "@/hooks/use-noindex.svelte";

  useNoindex();
</script>

<Layout>
  <main
    class="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-20 pb-32 text-center md:pb-20"
  >
    <div class="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        class="absolute left-1/4 top-1/4 h-64 w-64 animate-pulse rounded-full bg-primary/5 blur-3xl"
      ></div>
      <div
        class="absolute bottom-1/4 right-1/4 h-96 w-96 animate-pulse rounded-full bg-primary/5 blur-3xl delay-1000"
      ></div>
    </div>
    <div class="relative z-10 mx-auto max-w-2xl">
      <div
        class="animate-in zoom-in duration-500 mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10"
      >
        <FileQuestionMark class="h-12 w-12 text-primary" strokeWidth={1.5} />
      </div>
      <div class="relative mb-6">
        <h1
          class="slide-in-from-bottom-4 animate-in bg-linear-to-br from-primary via-primary/80 to-primary/60 bg-clip-text text-8xl font-black text-transparent duration-700 md:text-9xl"
        >
          404
        </h1>
        <div
          class="absolute inset-0 animate-pulse bg-linear-to-br from-primary/20 to-transparent blur-2xl"
        ></div>
      </div>
      <h2
        class="slide-in-from-bottom-5 animate-in delay-100 mb-4 text-2xl font-bold text-foreground duration-700 md:text-3xl"
      >
        Page Not Found
      </h2>

      <p
        class="slide-in-from-bottom-6 animate-in delay-200 mb-3 text-base text-muted-foreground duration-700 md:text-lg"
      >
        The page you're looking for seems to have wandered off into the digital void.
      </p>

      <p
        class="slide-in-from-bottom-7 animate-in delay-300 mb-10 text-sm text-muted-foreground/80 duration-700"
      >
        It might have been moved, deleted, or perhaps it never existed.
      </p>
      <div
        class="slide-in-from-bottom-8 animate-in delay-400 flex flex-col items-center justify-center gap-4 duration-700 sm:flex-row"
      >
        <a
          href="#/"
          class="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-105 hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 active:scale-95"
        >
          <House class="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
          Back to Home
        </a>

        <a
          href="#/blog"
          class="group inline-flex items-center gap-2 rounded-xl border-2 border-border bg-card px-6 py-3 font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:bg-accent active:scale-95"
        >
          <Search class="h-5 w-5 transition-transform group-hover:rotate-12" />
          Browse Blog
        </a>
      </div>
      <div
        class="fade-in animate-in delay-500 mt-12 border-t border-border/50 pt-8 duration-700"
      >
        <p class="mb-4 text-sm text-muted-foreground">
          Lost? Here are some helpful links:
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <a
            href="#/"
            class="text-sm text-primary transition hover:text-primary/80 hover:underline"
          >
            Home
          </a>
          <span class="text-muted-foreground/40">•</span>
          <a
            href="#/blog"
            class="text-sm text-primary transition hover:text-primary/80 hover:underline"
          >
            Blog
          </a>
          <span class="text-muted-foreground/40">•</span>
          <a
            href="#/portfolio"
            class="text-sm text-primary transition hover:text-primary/80 hover:underline"
          >
            Portfolio
          </a>
          <span class="text-muted-foreground/40">•</span>
          <a
            href="#/about"
            class="text-sm text-primary transition hover:text-primary/80 hover:underline"
          >
            About
          </a>
        </div>
      </div>
    </div>

    <div
      class="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-border to-transparent"
    ></div>
  </main>
</Layout>
