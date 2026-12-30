<script lang="ts">
  import {
    Mail,
    Send,
    ArrowUp,
    Terminal,
    FileText,
  } from "@lucide/svelte";
  import GithubIcon from "./icons/GithubIcon.svelte";
  import LinkedinIcon from "./icons/LinkedinIcon.svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";

  const year = new Date().getFullYear();
  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ el: () => el });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      icon: GithubIcon,
      href: "https://github.com/renaldyhidayatt",
      label: "GitHub",
    },
    {
      icon: LinkedinIcon,
      href: "https://linkedin.com/in/renaldyhidayatt",
      label: "LinkedIn",
    },
    {
      icon: Mail,
      href: "mailto:renaldyhidayatt@gmail.com",
      label: "Email",
    },
    {
      icon: Send,
      href: "https://t.me/QuickHandle",
      label: "Telegram",
    },
  ];
</script>

<footer class="relative mt-20 overflow-hidden pb-32 md:mt-32 md:pb-12">
  <div class="mx-auto max-w-6xl px-6">
    <!-- CTA panel -->
    <div
      bind:this={el}
      class="retro-paper relative mb-16 p-5 text-center transition-[transform,opacity] duration-700 sm:p-8 md:p-12 {reveal.isVisible
        ? 'opacity-100 translate-y-0'
        : 'opacity-0 translate-y-12'}"
    >
      <div class="relative mx-auto max-w-2xl space-y-4">
        <!-- Status badge -->
        <div class="inline-flex max-w-full items-center gap-2 border-2 border-ink bg-badge px-3 py-1 font-mono text-[11px] font-bold text-badge-ink shadow-retro-sm sm:text-xs">
          <Terminal class="h-3.5 w-3.5" />
          <span>STATUS: OPEN TO ENGINEERING OPPORTUNITIES</span>
        </div>

        <h2 class="text-2xl font-black tracking-tight text-foreground md:text-3xl lg:text-4xl">
          Looking for a team to <br class="hidden sm:inline" />
          learn, build, and contribute.
        </h2>

        <p class="mx-auto max-w-lg text-xs leading-relaxed text-muted-foreground md:text-sm">
          Backend and systems engineer focused on reliable services, distributed messaging, and observability.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="https://drive.google.com/file/d/1GOsA4vVKi7JXENMA3wY4hGT-epE6Lv0Y/preview"
            target="_blank"
            rel="noreferrer"
            class="retro-btn retro-btn-secondary group"
          >
            <FileText class="h-4 w-4" />
            <span>View Resume</span>
          </a>
          <a
            href="mailto:renaldyhidayatt@gmail.com?subject=Engineering%20Opportunity%20-%20Renaldy%20Hidayat"
            class="retro-btn group"
          >
            <Mail class="h-4 w-4" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="flex flex-col items-center justify-between gap-6 border-t-2 border-ink pt-8 md:flex-row">
      <div class="space-y-1.5 text-center md:text-left">
        <p class="flex items-center justify-center gap-1 text-lg font-black tracking-tight text-foreground md:justify-start">
          Renaldy<span class="text-primary">.</span>Hidayat
          <span class="retro-badge-neutral ml-2">v2.0</span>
        </p>
        <p class="text-[11px] font-medium tracking-wide text-muted-foreground">
          © {year} • Engineered with precision & craft
        </p>
      </div>

      <!-- Social links -->
      <div class="flex items-center gap-4">
        {#each socialLinks as link (link.label)}
          {const Icon = $derived(link.icon)}
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            class="grid size-11 place-items-center border-2 border-ink bg-surface text-muted-foreground shadow-retro-sm transition-all duration-150 hover:-translate-y-1 hover:bg-accent-light hover:text-foreground hover:shadow-retro"
          >
            <Icon class="h-5 w-5" />
          </a>
        {/each}
      </div>

      <!-- Back to top button -->
      <button
        type="button"
        onclick={scrollToTop}
        class="retro-btn retro-btn-secondary group px-4! py-2!"
        aria-label="Back to top"
      >
        <span>Back to top</span>
        <ArrowUp class="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
      </button>
    </div>
  </div>
</footer>
