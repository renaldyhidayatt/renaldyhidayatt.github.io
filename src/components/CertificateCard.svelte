<script lang="ts">
  import { Eye, Download } from "@lucide/svelte";
  import { useReveal } from "@/hooks/use-reveal.svelte";
  import { certificateUrl, type Certificate } from "@/data/certificates";

  let { cert, index }: { cert: Certificate; index: number } = $props();

  let el: HTMLDivElement | undefined = $state();
  const reveal = useReveal({ threshold: 0.1, el: () => el });
  const Icon = $derived(cert.icon);
  const href = $derived(certificateUrl(cert));
</script>

<div
  bind:this={el}
  class="group h-full transform-gpu transition-[transform,opacity] duration-500 {reveal.isVisible
    ? 'translate-y-0 opacity-100'
    : 'translate-y-8 opacity-0'}"
  style="transition-delay: {(index % 3) * 80}ms"
>
  <article
    class="retro-card relative flex h-full flex-col justify-between overflow-hidden p-5"
  >
    <div class="relative mb-4 flex items-start justify-between gap-3">
      <span
        class="grid size-12 place-items-center border-2 border-ink bg-badge text-badge-ink shadow-retro-sm"
      >
        <Icon class="size-6" />
      </span>
      <span
        class="border-2 border-ink bg-surface px-2 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground"
      >
        {cert.year}
      </span>
    </div>

    <div class="relative flex flex-1 flex-col">
      <h2 class="text-lg font-black leading-snug tracking-tight text-foreground">
        {cert.title}
      </h2>
      <p class="mt-1 text-xs leading-relaxed text-muted-foreground md:text-sm">
        {cert.issuer}
      </p>

      <div class="mt-4 flex items-center gap-2 border-t-2 border-ink pt-4">
        <a
          href="#/sertifikat/{cert.slug}"
          class="retro-btn retro-btn-secondary inline-flex flex-1 items-center justify-center gap-2 text-xs"
        >
          <Eye class="size-4" />
          View
        </a>
        <a
          href={href}
          download={cert.file}
          class="retro-btn inline-flex items-center justify-center gap-2 text-xs"
          aria-label="Download {cert.title}"
        >
          <Download class="size-4" />
        </a>
      </div>
    </div>
  </article>
</div>
