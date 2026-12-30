<script lang="ts">
  import Layout from "@/components/Layout.svelte";
  import { getCertificate, certificateUrl } from "@/data/certificates";
  import {
    ArrowLeft,
    ExternalLink,
    Download,
    FileText,
    ShieldCheck,
  } from "@lucide/svelte";

  let { slug }: { slug: string } = $props();
  const cert = $derived(getCertificate(slug));
</script>

{#if !cert}
  <Layout maxWidth="max-w-3xl">
    <div class="space-y-6 py-24 text-center">
      <span
        class="mx-auto inline-grid size-16 place-items-center border-2 border-ink bg-surface shadow-retro-sm"
      >
        <FileText class="size-8 text-muted-foreground" />
      </span>
      <h1 class="text-3xl font-black tracking-tighter text-foreground md:text-4xl">
        Certificate not found
      </h1>
      <p class="text-sm text-muted-foreground md:text-base">
        The certificate you're looking for doesn't exist or has been moved.
      </p>
      <a
        href="/sertifikat"
        class="retro-btn retro-btn-secondary inline-flex items-center gap-2 text-xs"
      >
        <ArrowLeft class="size-4" />
        Back to certificates
      </a>
    </div>
  </Layout>
{:else}
  {const Icon = $derived(cert.icon)}
  {const href = $derived(cert ? certificateUrl(cert) : "")}
  <Layout maxWidth="max-w-5xl">
    <div class="pt-8">
      <a
        href="/sertifikat"
        class="group inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft class="size-4 transition-transform group-hover:-translate-x-1" />
        All certificates
      </a>
    </div>

    <header class="space-y-6 py-8 md:py-10">
      <div class="flex items-start gap-4">
        <span
          class="grid size-14 shrink-0 place-items-center border-2 border-ink bg-badge text-badge-ink shadow-retro-sm"
        >
          <Icon class="size-7" />
        </span>
        <div class="min-w-0 space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="retro-badge">credential</span>
            <span
              class="border-2 border-ink bg-surface px-2 py-1 text-[11px] font-black uppercase tracking-widest text-muted-foreground"
            >
              {cert.year}
            </span>
          </div>
          <h1
            class="text-2xl font-black leading-tight tracking-tighter text-foreground sm:text-3xl md:text-5xl"
          >
            {cert.title}
          </h1>
          <p class="text-sm font-bold text-muted-foreground md:text-base">
            Issued by {cert.issuer}
          </p>
        </div>
      </div>

      <p class="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
        {cert.description}
      </p>

      <div class="flex flex-wrap items-center gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          class="retro-btn inline-flex items-center gap-2 text-xs"
        >
          <ExternalLink class="size-4" />
          Open PDF in new tab
        </a>
        <a
          href={href}
          download={cert.file}
          class="retro-btn retro-btn-secondary inline-flex items-center gap-2 text-xs"
        >
          <Download class="size-4" />
          Download PDF
        </a>
      </div>
    </header>

    <section class="mb-10">
      <div class="mb-3 flex items-center gap-3">
        <ShieldCheck class="size-4 text-primary" />
        <h2 class="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
          Document preview
        </h2>
        <div class="h-[2px] flex-1 bg-border"></div>
      </div>

      <div class="retro-card overflow-hidden">
        <object data={href} type="application/pdf" title={cert.title} class="block h-[60vh] w-full sm:h-[70vh] md:h-[80vh]">
          <div class="space-y-4 p-5 text-center sm:p-8">
            <FileText class="mx-auto size-10 text-muted-foreground" />
            <p class="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
              Your browser can't display the PDF inline. Open it in a new tab or download it
              using the buttons above.
            </p>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              class="retro-btn retro-btn-secondary inline-flex items-center gap-2 text-xs"
            >
              <ExternalLink class="size-4" />
              Open PDF in new tab
            </a>
          </div>
        </object>
      </div>
    </section>
  </Layout>
{/if}
