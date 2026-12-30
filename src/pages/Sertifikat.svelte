<script lang="ts">
  import Layout from "@/components/Layout.svelte";
  import CertificateCard from "@/components/CertificateCard.svelte";
  import { CERTIFICATES } from "@/data/certificates";
  import { FileText } from "@lucide/svelte";
</script>

<Layout maxWidth="max-w-5xl">
  <header class="space-y-6 py-12 md:py-16">
    <div class="flex items-center gap-3">
      <span class="retro-badge">credentials</span>
      <span
        class="border-2 border-ink bg-surface px-2 py-1 text-[11px] font-black uppercase tracking-widest text-muted-foreground"
      >
        {CERTIFICATES.length} files
      </span>
    </div>
    <h1 class="text-3xl font-black leading-none tracking-tighter text-foreground sm:text-4xl md:text-6xl">
      Certificates
    </h1>
    <p class="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
      A collection of certifications and training credentials covering cybersecurity, offensive
      &amp; defensive operations, and networking. Open any certificate to view the full document
      or download it for your records.
    </p>
  </header>

  <section class="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
    {#each CERTIFICATES as cert, index (cert.file)}
      <CertificateCard {cert} {index} />
    {/each}
  </section>

  <footer
    class="mt-10 flex items-center gap-3 border-2 border-ink bg-surface p-4 shadow-retro-sm"
  >
    <FileText class="size-5 text-primary" />
    <p class="text-xs text-muted-foreground md:text-sm">
      Certificates are stored locally and served as PDF documents.{" "}
      <a href="/about" class="font-black text-primary underline underline-offset-2">
        Back to about
      </a>
    </p>
  </footer>
</Layout>
