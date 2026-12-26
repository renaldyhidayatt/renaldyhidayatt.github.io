<script lang="ts">
  import { onMount } from "svelte";
  import {
    TrendingUp,
    Code2,
    Zap,
    Flame,
    Calendar,
    Award,
    Target,
    Activity,
    BarChart3,
    Binary,
    Clock,
  } from "@lucide/svelte";
  import Layout from "@/components/Layout.svelte";
  import StatCard from "@/components/stats/StatCard.svelte";
  import LanguageBar from "@/components/stats/LanguageBar.svelte";
  import ActivityHeatmap from "@/components/stats/ActivityHeatmap.svelte";

  const STATS_URL =
    "https://gist.githubusercontent.com/renaldyhidayatt/92e3466d7423c34c0b15f48979ff29c6/raw/triforce_stats.json";

  type StatsData = {
    xp: number;
    level: number;
    chars_typed: number;
    lines_typed: number;
    sessions: number;
    time_coding: number;
    last_session_start: number;
    achievements: Record<string, unknown>;
    chars_by_language: Record<string, number>;
    daily_activity: Record<string, number>;
    current_streak: number;
    longest_streak: number;
  };

  const emptyStats: StatsData = {
    xp: 0,
    level: 0,
    chars_typed: 0,
    lines_typed: 0,
    sessions: 0,
    time_coding: 0,
    last_session_start: 0,
    achievements: {},
    chars_by_language: {},
    daily_activity: {},
    current_streak: 0,
    longest_streak: 0,
  };

  let stats = $state<StatsData>(emptyStats);
  let isLoading = $state(true);

  onMount(() => {
    fetch(STATS_URL, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        stats = {
          ...data,
          time_coding: Math.round(data.time_coding / 3600),
        };
      })
      .catch(() => {})
      .finally(() => (isLoading = false));
  });

  const languageEntries = $derived.by(() => {
    const entries = Object.entries(stats.chars_by_language).sort(
      ([, a], [, b]) => b - a
    );
    const maxValue = entries[0]?.[1] ?? 1;
    return entries.slice(0, 10).map(([lang, value]) => ({
      lang,
      value,
      percentage: Math.min(100, (value / maxValue) * 100),
    }));
  });
</script>

{#if isLoading}
  <Layout>
    <main class="mx-auto max-w-6xl px-6 py-20">
      <div class="flex min-h-[50vh] items-center justify-center">
        <div class="relative">
          <div class="h-16 w-16 rounded-full border-4 border-primary/20"></div>
          <div
            class="absolute inset-0 h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent"
          ></div>
        </div>
      </div>
    </main>
  </Layout>
{:else}
  <Layout>
    <main class="mx-auto max-w-6xl px-6 py-20 pb-20 font-sans md:pb-0">
      <header class="relative mb-20 space-y-10 text-center">
        <div class="absolute inset-0 -z-10 rounded-full bg-primary/5 blur-[120px]"></div>
        <div class="animate-slide-up space-y-4">
          <div
            class="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary"
          >
            <Activity class="h-3.5 w-3.5" />
            System Telemetry
          </div>
          <h1
            class="text-5xl font-black leading-tight tracking-tighter text-foreground md:text-7xl"
          >
            Engineering <span class="italic text-primary">Metrics</span>
          </h1>
          <p
            class="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            Real-time telemetry from my development environment, reflecting thousands of hours
            of architectural design and code execution.
          </p>
        </div>
      </header>

      <!-- ── Main Stat Grid ── -->
      <section class="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={TrendingUp}
          label="Dev Level"
          value={stats.level}
          gradient="from-blue-500/10 to-cyan-500/10"
          index={0}
        />
        <StatCard
          icon={Zap}
          label="Total XP"
          value={stats.xp}
          gradient="from-purple-500/10 to-pink-500/10"
          index={1}
        />
        <StatCard
          icon={Activity}
          label="Code Sessions"
          value={stats.sessions}
          gradient="from-green-500/10 to-emerald-500/10"
          index={2}
        />
        <StatCard
          icon={Clock}
          label="Execution Hours"
          value={stats.time_coding}
          gradient="from-orange-500/10 to-red-500/10"
          index={3}
        />
      </section>

      <section class="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div
          class="glass-strong group relative rounded-[40px] border-border/50 p-8 transition-all duration-500 hover:border-primary/50"
        >
          <div class="flex items-center gap-6">
            <div
              class="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 transition-all duration-500 group-hover:bg-orange-500 group-hover:text-white"
            >
              <Flame class="h-8 w-8" />
            </div>
            <div>
              <p class="mb-1 text-xs font-black uppercase tracking-widest text-muted-foreground">
                Current Streak
              </p>
              <p class="text-4xl font-black text-foreground">
                {stats.current_streak}{" "}
                <span class="text-lg text-muted-foreground">Days</span>
              </p>
            </div>
          </div>
        </div>
        <div
          class="glass-strong group relative rounded-[40px] border-border/50 p-8 transition-all duration-500 hover:border-primary/50"
        >
          <div class="flex items-center gap-6">
            <div
              class="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <Award class="h-8 w-8" />
            </div>
            <div>
              <p class="mb-1 text-xs font-black uppercase tracking-widest text-muted-foreground">
                Longest Streak
              </p>
              <p class="text-4xl font-black text-foreground">
                {stats.longest_streak}{" "}
                <span class="text-lg text-muted-foreground">Days</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <!-- ── Heatmap section ── -->
        <section class="lg:col-span-2">
          <div
            class="glass group relative h-full overflow-hidden rounded-[50px] border-border/50 p-10"
          >
            <div class="absolute right-0 top-0 p-8 opacity-5">
              <BarChart3 class="h-32 w-32" />
            </div>
            <div class="relative space-y-10">
              <div class="flex items-center gap-4">
                <div
                  class="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary"
                >
                  <Calendar class="h-6 w-6" />
                </div>
                <h2 class="text-3xl font-black tracking-tighter text-foreground">
                  Commit Frequency
                </h2>
              </div>
              <ActivityHeatmap dailyActivity={stats.daily_activity} />
              <div
                class="flex items-center gap-2 rounded-2xl border border-primary/10 bg-primary/5 p-4 text-xs italic text-muted-foreground"
              >
                <Target class="h-4 w-4 text-primary" />
                Data represents interactive editor sessions and local binary executions.
              </div>
            </div>
          </div>
        </section>

        <!-- ── Language section ── -->
        <section class="lg:col-span-1">
          <div
            class="glass relative h-full overflow-hidden rounded-[50px] border-border/50 p-10"
          >
            <div class="absolute right-0 top-0 p-8 opacity-5">
              <Binary class="h-32 w-32" />
            </div>
            <div class="relative space-y-8">
              <div class="flex items-center gap-4">
                <div
                  class="rounded-2xl border border-primary/20 bg-primary/10 p-3 text-primary"
                >
                  <Code2 class="h-6 w-6" />
                </div>
                <h2 class="text-2xl font-black tracking-tighter text-foreground">
                  Stack Usage
                </h2>
              </div>
              <div class="space-y-6">
                {#each languageEntries as entry, index (entry.lang)}
                  <LanguageBar
                    lang={entry.lang}
                    value={entry.value}
                    percentage={entry.percentage}
                    {index}
                  />
                {/each}
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer
        class="glass-strong animate-fade-in mt-20 flex items-start gap-4 rounded-[32px] border-primary/10 p-8 text-sm text-muted-foreground"
        style="animation-delay: 0.8s"
      >
        <Activity class="h-6 w-6 shrink-0 text-primary" />
        <p class="italic leading-relaxed">
          The metrics above are autonomously aggregated from local telemetry and production
          logs. They serve as a proof-of-focus, visualizing the thousands of invisible
          engineering steps behind every project in my portfolio.
        </p>
      </footer>
    </main>
  </Layout>
{/if}
