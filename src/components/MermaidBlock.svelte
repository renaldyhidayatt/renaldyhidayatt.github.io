<script lang="ts">
  import { Copy, Check, Eye, Code, ZoomIn, ZoomOut, RotateCcw } from "@lucide/svelte";
  import { render } from "pele";

  let { chart }: { chart: string } = $props();

  let copied = $state(false);
  let viewMode = $state<"diagram" | "code">("diagram");
  let scale = $state(1);

  const renderResult = $derived.by(() => {
    const trimmed = chart.trim();
    if (!trimmed) return null;
    try {
      const res = render(trimmed);
      return { success: true, svg: res.svg, type: res.type || "diagram" };
    } catch (err: any) {
      console.warn("Pele diagram render error:", err);
      return {
        success: false,
        error: err?.message || String(err),
        snippet: err?.snippet || "",
      };
    }
  });

  const isFailed = $derived(Boolean(renderResult && !renderResult.success));
  const activeView = $derived(isFailed ? "code" : viewMode);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(chart.trim());
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch (err) {
      console.error("Failed to copy mermaid code:", err);
    }
  }

  const zoomIn = () => (scale = Math.min(scale + 0.25, 2.5));
  const zoomOut = () => (scale = Math.max(scale - 0.25, 0.5));
  const zoomReset = () => (scale = 1);
</script>

<div
  style="position: relative; margin: 2.5rem 0; border: 2px solid hsl(var(--border)); box-shadow: 5px 5px 0 hsl(var(--border)); background: hsl(var(--card)); overflow: hidden;"
>
  <!-- Header bar -->
  <div
    style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.45rem 0.85rem; background: hsl(var(--foreground)); color: hsl(var(--background)); border-bottom: 2px solid hsl(var(--border));"
  >
    <div style="display: flex; align-items: center; gap: 0.5rem;">
      <span
        style="font-family: var(--font-mono); font-size: 11px; font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase; background: hsl(var(--primary)); color: hsl(var(--primary-foreground)); padding: 2px 6px; border: 1.5px solid hsl(var(--border));"
      >
        MERMAID
      </span>
      {#if renderResult?.success && renderResult.type}
        <span
          style="font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.85;"
        >
          {renderResult.type}
        </span>
      {/if}
    </div>

    <!-- Action Controls -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem;">
      {#if !isFailed}
        <!-- Toggle Diagram / Code -->
        <div
          style="display: flex; border: 1px solid hsl(var(--background) / 0.3); padding: 1px; background: hsl(var(--foreground));"
        >
          <button
            type="button"
            onclick={() => (viewMode = "diagram")}
            style="display: flex; align-items: center; gap: 3px; font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 2px 6px; border: none; cursor: pointer; background: {activeView ===
            'diagram'
              ? 'hsl(var(--background))'
              : 'transparent'}; color: {activeView === 'diagram'
              ? 'hsl(var(--foreground))'
              : 'hsl(var(--background))'};"
            title="View Rendered Diagram"
          >
            <Eye style="width: 11px; height: 11px;" />
            <span>Preview</span>
          </button>
          <button
            type="button"
            onclick={() => (viewMode = "code")}
            style="display: flex; align-items: center; gap: 3px; font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 2px 6px; border: none; cursor: pointer; background: {activeView ===
            'code'
              ? 'hsl(var(--background))'
              : 'transparent'}; color: {activeView === 'code'
              ? 'hsl(var(--foreground))'
              : 'hsl(var(--background))'};"
            title="View Mermaid Syntax"
          >
            <Code style="width: 11px; height: 11px;" />
            <span>Code</span>
          </button>
        </div>

        <!-- Zoom controls for diagram view -->
        {#if activeView === "diagram"}
          <div
            style="display: flex; align-items: center; gap: 2px; border-left: 1px solid hsl(var(--background) / 0.3); padding-left: 0.4rem; margin-left: 0.2rem;"
          >
            <button
              type="button"
              onclick={zoomIn}
              style="background: transparent; border: none; color: hsl(var(--background)); cursor: pointer; padding: 2px; display: flex;"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn style="width: 12px; height: 12px;" />
            </button>
            <button
              type="button"
              onclick={zoomOut}
              style="background: transparent; border: none; color: hsl(var(--background)); cursor: pointer; padding: 2px; display: flex;"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut style="width: 12px; height: 12px;" />
            </button>
            {#if scale !== 1}
              <button
                type="button"
                onclick={zoomReset}
                style="background: transparent; border: none; color: hsl(var(--background)); cursor: pointer; padding: 2px; display: flex;"
                title="Reset zoom"
                aria-label="Reset zoom"
              >
                <RotateCcw style="width: 11px; height: 11px;" />
              </button>
            {/if}
          </div>
        {/if}
      {/if}

      <!-- Copy button -->
      <button
        type="button"
        onclick={handleCopy}
        style="display: flex; align-items: center; gap: 4px; font-family: var(--font-mono); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: hsl(var(--background)); background: transparent; border: none; cursor: pointer; padding: 2px 6px; outline: none;"
        aria-label="Copy Mermaid syntax"
      >
        {#if copied}
          <Check style="width: 12px; height: 12px;" />
          <span>Copied!</span>
        {:else}
          <Copy style="width: 12px; height: 12px;" />
          <span>Copy</span>
        {/if}
      </button>
    </div>
  </div>

  <!-- Body -->
  {#if activeView === "diagram" && renderResult?.success}
    <div
      class="pele-diagram-wrapper custom-scrollbar p-4 sm:p-6"
      style="overflow-x: auto; background: hsl(var(--card)); display: flex; justify-content: center; align-items: center; min-height: 140px;"
    >
      <div
        style="transform: scale({scale}); transform-origin: center center; transition: transform 120ms ease-out; max-width: 100%; width: 100%; display: flex; justify-content: center;"
      >
        {@html renderResult.svg}
      </div>
    </div>
  {:else}
    <div style="background: var(--terminal-background, #1f261c);">
      {#if isFailed && renderResult && !renderResult.success}
        <div
          style="padding: 0.75rem 1rem; background: hsl(var(--destructive) / 0.15); border-bottom: 1px solid hsl(var(--border)); font-family: var(--font-mono); font-size: 11px; color: hsl(var(--foreground));"
        >
          <span style="font-weight: 900; color: hsl(var(--destructive));">SYNTAX WARNING:</span>{" "}
          {renderResult.error}
        </div>
      {/if}
      <pre
        class="custom-scrollbar"
        style="display: block; overflow-x: auto; padding: 1.1rem 1.25rem; font-size: 13px; line-height: 1.7; font-family: var(--font-mono); white-space: pre; color: var(--terminal-text, #d9e3b8); background: transparent; margin: 0;"
      ><code>{chart.trim()}</code></pre>
    </div>
  {/if}
</div>
