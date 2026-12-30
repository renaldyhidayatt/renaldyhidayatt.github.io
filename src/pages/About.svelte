<script lang="ts">
  import Layout from "@/components/Layout.svelte";
  import AboutSec from "@/components/AboutSec.svelte";
  import GithubIcon from "@/components/icons/GithubIcon.svelte";
  import LinkedinIcon from "@/components/icons/LinkedinIcon.svelte";
  import { getTheme } from "@/lib/theme.svelte";
  import {
    Terminal,
    FileText,
    ArrowRight,
    Layers,
    BookOpen,
    ExternalLink,
    Copy,
    Check,
  } from "@lucide/svelte";
  import {
    STATS,
    PROFILE_SUMMARY,
    LEARNING_PILLARS,
    CORE_PILLARS,
    SELECTED_PROJECTS,
    SKILL_CATEGORIES,
  } from "@/data/about";

  let copiedEmail = $state(false);

  function handleCopyEmail() {
    navigator.clipboard.writeText("renaldyhidayatt@gmail.com");
    copiedEmail = true;
    setTimeout(() => (copiedEmail = false), 2000);
  }
</script>

<Layout maxWidth="w-full">
  <div class="mx-auto max-w-6xl py-14 md:py-20">
    <!-- ── Hero Profile Header ── -->
    <header class="relative mb-14 md:mb-20">
      <div class="grid items-center gap-12 md:grid-cols-[260px_1fr]">
        <!-- Profile photo in brutalist retro paper frame -->
        <div class="group animate-scale-in mx-auto max-w-[260px] md:mx-0">
          <div
            class="retro-paper -rotate-2 p-3 transition-transform duration-300 group-hover:rotate-0"
          >
            <img
              src={getTheme().includes("dark") ? "/dark.png" : "/light.png"}
              alt="Renaldy Hidayat"
              class="aspect-square w-full border-2 border-ink object-cover grayscale-[0.15] transition-all duration-300 group-hover:grayscale-0"
            />
            <div
              class="mt-3 flex items-center justify-between border-t-2 border-ink pt-2 font-mono text-[11px] font-black uppercase text-muted-foreground"
            >
              <span>SYSTEM_ID: RH-01</span>
              <span class="inline-flex items-center gap-1 text-primary">
                <span
                  class="inline-block size-2 animate-ping rounded-full bg-primary"
                ></span>
                AVAILABLE
              </span>
            </div>
          </div>
        </div>

        <div class="space-y-6 pt-2">
          <div class="animate-slide-up space-y-3">
            <div
              class="inline-flex items-center gap-2 border-2 border-ink bg-badge px-3 py-1 text-xs font-black tracking-wide text-badge-ink shadow-retro-sm"
            >
              <Terminal class="h-3.5 w-3.5" />
              BACKEND &amp; SYSTEMS ENGINEER
            </div>
            <h1
              class="text-4xl font-black leading-tight tracking-tighter text-foreground md:text-6xl"
            >
              Renaldy <br />
              <span class="retro-highlight mt-1 inline-block">Hidayat</span>
            </h1>
            <p class="text-lg font-bold leading-snug text-muted-foreground md:text-xl">
              Building and experimenting with software projects across backend infrastructure,
              systems programming, and applied AI.
            </p>
          </div>

          <!-- Quick Action Bar -->
          <div
            class="animate-slide-up flex flex-wrap gap-3"
            style="animation-delay: 0.15s"
          >
            <a
              href="https://drive.google.com/file/d/1GOsA4vVKi7JXENMA3wY4hGT-epE6Lv0Y/preview"
              target="_blank"
              rel="noopener noreferrer"
              class="retro-btn group whitespace-nowrap"
            >
              <FileText class="h-4 w-4 transition-transform group-hover:rotate-6" />
              Resume (PDF)
            </a>
            <button
              type="button"
              onclick={handleCopyEmail}
              class="retro-btn retro-btn-secondary group max-w-full"
            >
              {#if copiedEmail}
                <Check class="h-4 w-4 shrink-0 text-primary" />
              {:else}
                <Copy class="h-4 w-4 shrink-0" />
              {/if}
              <span class="break-all">{copiedEmail ? "Email Copied!" : "renaldyhidayatt@gmail.com"}</span>
            </button>
            <a
              href="https://linkedin.com/in/renaldyhidayatt"
              target="_blank"
              rel="noopener noreferrer"
              class="retro-btn retro-btn-secondary group whitespace-nowrap"
            >
              <LinkedinIcon class="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/renaldyhidayatt"
              target="_blank"
              rel="noopener noreferrer"
              class="retro-btn retro-btn-secondary group whitespace-nowrap"
            >
              <GithubIcon class="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <!-- ── Key Metrics Strip ── -->
      <div
        class="animate-fade-in mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4"
        style="animation-delay: 0.25s"
      >
        {#each STATS as stat (stat.label)}
          <div
            class="retro-card group p-4 transition-transform duration-200 hover:-translate-y-1 sm:p-5"
          >
            <div class="font-mono text-2xl font-black text-primary md:text-3xl">
              {stat.value}
            </div>
            <div class="mt-1 text-xs font-black tracking-tight text-foreground">
              {stat.label}
            </div>
            <div class="mt-0.5 text-[11px] text-muted-foreground">{stat.desc}</div>
          </div>
        {/each}
      </div>
    </header>

    <!-- ── Content Sections ── -->
    <div class="space-y-16 md:space-y-24">
      <!-- 1. About Me / Profile Overview -->
      <AboutSec title="About Me" badge="Background" delay="0s">
        <div class="retro-paper space-y-6 p-6 md:p-8">
          <div class="border-b-2 border-ink pb-4">
            <h3 class="text-xl font-black text-foreground md:text-2xl">Profile &amp; Focus</h3>
            <p class="mt-1 text-xs text-muted-foreground md:text-sm">
              A quick overview of what I focus on and what I'm currently looking for.
            </p>
          </div>

          <!-- Summary grid -->
          <div class="grid gap-4 md:grid-cols-2">
            {#each PROFILE_SUMMARY as item (item.title)}
              <div class="border-2 border-ink bg-surface p-4 shadow-retro-sm">
                <div class="mb-1 font-mono text-[11px] font-black uppercase text-primary">
                  {item.title}
                </div>
                <p class="text-xs font-semibold leading-relaxed text-foreground md:text-sm">
                  {item.content}
                </p>
              </div>
            {/each}
          </div>

          <!-- Grounded narrative statement -->
          <div class="border-2 border-ink bg-accent-light p-5 shadow-retro-sm">
            <p class="text-sm font-medium leading-relaxed text-foreground md:text-base">
              I'm early in my professional career, so most of my engineering experience comes
              from independent projects and self-study. Through these projects, I've built a
              portfolio of backend services, explored low-level tracing with eBPF, and
              documented my findings in technical case studies. I'm looking for an opportunity
              to join an engineering team where I can learn from experienced engineers and
              gradually take on more responsibility.
            </p>
          </div>
        </div>
      </AboutSec>

      <!-- 2. Engineering Approach -->
      <AboutSec title="How I Approach Engineering" badge="Mindset" delay="0.1s">
        <div class="space-y-4">
          <p class="text-sm leading-relaxed text-muted-foreground md:text-base">
            I like understanding how things work underneath the abstraction. Here are some of
            the principles that guide my projects and self-study:
          </p>

          <div class="grid gap-4 md:grid-cols-2">
            {#each LEARNING_PILLARS as pillar (pillar.area)}
              <div class="retro-card flex flex-col justify-between p-6">
                <div class="space-y-2">
                  <div
                    class="inline-block border border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase text-badge-ink"
                  >
                    {pillar.area}
                  </div>
                  <h3 class="text-base font-black text-foreground">{pillar.focus}</h3>
                  <p class="text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {pillar.description}
                  </p>
                </div>
              </div>
            {/each}
          </div>
        </div>
      </AboutSec>

      <!-- 3. Areas of Exploration -->
      <AboutSec title="Areas of Exploration" badge="Technical Areas" delay="0.15s">
        <div class="grid gap-6 md:grid-cols-2">
          {#each CORE_PILLARS as pillar (pillar.title)}
            {const Icon = $derived(pillar.icon)}
            <div class="retro-card group flex flex-col justify-between p-7">
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <span
                    class="grid size-11 place-items-center border-2 border-ink bg-accent-light shadow-retro-sm transition-transform duration-200 group-hover:-rotate-6"
                  >
                    <Icon class="h-6 w-6 text-foreground" />
                  </span>
                  <span
                    class="border-2 border-ink bg-badge px-2.5 py-0.5 font-mono text-[11px] font-black uppercase text-badge-ink"
                  >
                    {pillar.badge}
                  </span>
                </div>
                <div>
                  <h3 class="text-lg font-black tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <p class="mt-1 font-mono text-xs font-bold text-primary">
                    {pillar.headline}
                  </p>
                </div>
                <p class="text-xs leading-relaxed text-muted-foreground md:text-sm">
                  {pillar.description}
                </p>
              </div>

              <div class="mt-6 border-t-2 border-ink pt-4">
                <div class="mb-4 space-y-1.5">
                  {#each pillar.proofPoints as point (point)}
                    <div
                      class="flex items-start gap-2 font-mono text-xs text-foreground"
                    >
                      <span class="font-bold text-primary">▸</span>
                      <span>{point}</span>
                    </div>
                  {/each}
                </div>
                <a
                  href={pillar.link}
                  class="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-black text-foreground transition-colors hover:text-primary"
                >
                  <span>View Project Details</span>
                  <ArrowRight
                    class="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>
          {/each}
        </div>
      </AboutSec>

      <!-- 4. Selected Projects -->
      <AboutSec title="Selected Projects" badge="Portfolio Highlights" delay="0.2s">
        <div class="grid gap-5 sm:grid-cols-2">
          {#each SELECTED_PROJECTS as project (project.title)}
            <a
              href={project.link}
              class="retro-panel group block p-6 transition-all duration-200 hover:-translate-y-1"
            >
              <div class="flex items-center justify-between gap-2">
                <span
                  class="border border-ink bg-badge px-2 py-0.5 font-mono text-[11px] font-black uppercase text-badge-ink"
                >
                  {project.tag}
                </span>
                <span
                  class="border border-ink bg-accent-light px-2 py-0.5 font-mono text-[11px] font-black text-foreground"
                >
                  {project.stat}
                </span>
              </div>
              <h3
                class="mt-3 flex items-center justify-between text-base font-black text-foreground transition-colors group-hover:text-primary"
              >
                <span>{project.title}</span>
                <ExternalLink
                  class="h-4 w-4 text-muted-foreground transition-transform group-hover:scale-110 group-hover:text-primary"
                />
              </h3>
              <p class="mt-2 text-xs leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </a>
          {/each}
        </div>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a href="/portfolio" class="retro-btn inline-flex items-center gap-2">
            <Layers class="h-4 w-4" />
            View All Portfolio Projects
          </a>
          <a
            href="/blog"
            class="retro-btn retro-btn-secondary inline-flex items-center gap-2"
          >
            <BookOpen class="h-4 w-4" />
            Read Technical Case Studies
          </a>
        </div>
      </AboutSec>

      <!-- 5. Complete Technology Stack Matrix -->
      <AboutSec title="Technologies & Tools" badge="Technical Stack" delay="0.25s">
        <div class="space-y-6">
          <p class="text-sm leading-relaxed text-muted-foreground md:text-base">
            Technologies I have actively worked with through my projects, experiments, and
            technical notes:
          </p>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {#each SKILL_CATEGORIES as cat (cat.title)}
              {const Icon = $derived(cat.icon)}
              <div class="retro-card group flex flex-col justify-between p-5">
                <div class="space-y-3">
                  <div class="flex items-center gap-3">
                    <span
                      class="grid size-9 shrink-0 place-items-center border-2 border-ink bg-accent-light shadow-retro-sm transition-transform duration-200 group-hover:-rotate-6"
                    >
                      <Icon class="h-4 w-4 text-foreground" />
                    </span>
                    <h3 class="text-sm font-black tracking-tight text-foreground">
                      {cat.title}
                    </h3>
                  </div>
                  <p class="text-[11px] font-medium leading-relaxed text-muted-foreground">
                    {cat.description}
                  </p>
                </div>
                <div class="mt-4 flex flex-wrap gap-1 border-t-2 border-ink pt-3">
                  {#each cat.skills as skill (skill)}
                    <span
                      class="border border-ink bg-surface px-1.5 py-0.5 font-mono text-[11px] font-bold text-muted-foreground transition-colors duration-150 hover:bg-accent-light hover:text-foreground"
                    >
                      {skill}
                    </span>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </div>
      </AboutSec>
    </div>
  </div>
</Layout>
