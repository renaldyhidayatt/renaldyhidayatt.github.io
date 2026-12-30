<script lang="ts">
  import { TERMINAL_TABS, TONE_CLASS } from "@/data/home";

  let activeId = $state(TERMINAL_TABS[0].id);
  // Animate lines only after the user switches tabs — initial render stays
  // fully visible so it never delays LCP.
  let animateLines = $state(false);

  const active = $derived(
    TERMINAL_TABS.find((tab) => tab.id === activeId) ?? TERMINAL_TABS[0]
  );
</script>

<div
  class="retro-terminal relative z-10"
  role="region"
  aria-label="Interactive terminal profile"
>
  <div class="retro-terminal-bar">
    <i></i>
    <i></i>
    <i></i>
    <span class="ml-2 truncate">renaldy@portfolio: ~/profile</span>
    <span class="ml-auto hidden items-center gap-1.5 font-normal sm:inline-flex">
      <span
        class="inline-block size-1.5 animate-pulse rounded-full bg-[var(--terminal-green)]"
      ></span>
      live
    </span>
  </div>

  <!-- Tabs -->
  <div
    class="relative z-20 flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-black/30 px-3 pt-2"
    role="tablist"
    aria-label="Terminal sections"
  >
    {#each TERMINAL_TABS as tab (tab.id)}
      {const isActive = $derived(tab.id === activeId)}
      <button
        type="button"
        role="tab"
        id="terminal-tab-{tab.id}"
        aria-selected={isActive}
        aria-controls="terminal-panel"
        onclick={() => {
          activeId = tab.id;
          animateLines = true;
        }}
        class="shrink-0 border-t-2 px-3 pb-1.5 pt-1 font-mono text-[11px] font-bold tracking-wide transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--terminal-green)] md:text-[11px] {isActive
          ? 'border-[var(--terminal-green)] bg-[var(--terminal-background)] text-[var(--terminal-text)]'
          : 'border-transparent text-[var(--terminal-muted)] hover:text-[var(--terminal-text)]'}"
      >
        {tab.label}
      </button>
    {/each}
  </div>

  <div
    id="terminal-panel"
    role="tabpanel"
    aria-labelledby="terminal-tab-{active.id}"
    class="relative z-20 min-h-[248px] p-5 font-mono text-[11px] leading-[1.75] tracking-tight md:min-h-[268px] md:text-[12.5px]"
  >
    {#key active.id}
      <div>
        {#each active.lines as line, lineIndex}
          <p
            class="whitespace-pre-wrap break-words {animateLines
              ? 'terminal-line'
              : ''}"
            style={animateLines
              ? `animation-delay: ${lineIndex * 55}ms`
              : undefined}
          >
            {#if line.length === 0}
              <span>&nbsp;</span>
            {:else}
              {#each line as segment, segmentIndex}
                <span class={TONE_CLASS[segment.tone ?? "plain"]}>
                  {segment.text}
                </span>
              {/each}
            {/if}
          </p>
        {/each}
      </div>
    {/key}

    <p
      class="mt-1 {animateLines ? 'terminal-line' : ''}"
      style={animateLines ? "animation-delay: 480ms" : undefined}
    >
      <span class="text-[var(--terminal-green)]">➜</span>
      {" "}
      <span class="text-[var(--terminal-blue)]">~</span>
      {" "}
      <span class="text-[var(--terminal-muted)]">{active.command}</span>
      <span class="terminal-cursor ml-1">▌</span>
    </p>
  </div>
</div>
