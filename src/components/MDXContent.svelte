<script lang="ts">
  import { tick, mount, unmount } from "svelte";
  import MermaidBlock from "./MermaidBlock.svelte";
  import { pushAnchor } from "@/lib/router.svelte";

  let { html }: { html: string } = $props();
  let container: HTMLDivElement | undefined = $state();

  const TERMINAL_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: hsl(var(--background)); flex-shrink: 0;"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" x2="20" y1="19" y2="19"></line></svg>';

  const COPY_SVG =
    '<svg class="copy-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>' +
    '<svg class="check-icon" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>' +
    '<span class="copy-idle">Copy</span><span class="copy-done">Copied!</span>';

  function enhance(root: HTMLElement) {
    const mermaidInstances: any[] = [];

    // ── Code blocks & mermaid diagrams ──────────────────────────────────
    const figures = Array.from(
      root.querySelectorAll<HTMLElement>("figure[data-rehype-pretty-code-figure]")
    );

    for (const figure of figures) {
      const pre = figure.querySelector<HTMLPreElement>("pre");
      if (!pre) continue;

      const codeEl = pre.querySelector("code");
      const language =
        pre.dataset.language || codeEl?.dataset.language || "";

      if (language === "mermaid") {
        const chart = pre.textContent ?? "";
        const placeholder = document.createElement("div");
        figure.replaceWith(placeholder);
        try {
          const instance = mount(MermaidBlock, {
            target: placeholder,
            props: { chart },
          });
          mermaidInstances.push(instance);
        } catch (error) {
          console.error("Failed to mount mermaid block", error);
        }
        continue;
      }

      const extras = Array.from(figure.children).filter((child) => child !== pre);

      const wrapper = document.createElement("div");
      wrapper.className = "mdx-codeblock";

      const header = document.createElement("div");
      header.className = "mdx-codeblock-header";

      const langWrap = document.createElement("div");
      langWrap.className = "mdx-codeblock-lang";
      langWrap.innerHTML = TERMINAL_SVG;
      if (language) {
        const label = document.createElement("span");
        label.className = "mdx-codeblock-lang-label";
        label.textContent = language;
        langWrap.appendChild(label);
      }
      header.appendChild(langWrap);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "mdx-codeblock-copy";
      button.dataset.copyCode = "";
      button.setAttribute("aria-label", "Copy code");
      button.innerHTML = COPY_SVG;
      header.appendChild(button);

      figure.replaceWith(wrapper);
      for (const extra of extras) wrapper.appendChild(extra);
      wrapper.appendChild(header);
      wrapper.appendChild(pre);

      pre.classList.add("custom-scrollbar");
      pre.style.display = "block";
      pre.style.overflowX = "auto";
      pre.style.padding = "1.1rem 1.25rem";
      pre.style.fontSize = "13px";
      pre.style.lineHeight = "1.7";
      pre.style.fontFamily = "var(--font-mono)";
      pre.style.whiteSpace = "pre";
      pre.style.color = "var(--terminal-text, #d9e3b8)";
      pre.style.background = "transparent";
      pre.style.margin = "0";
    }

    // ── Click delegation: copy buttons + in-page anchors ────────────────
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target) return;

      const copyButton = target.closest<HTMLButtonElement>("[data-copy-code]");
      if (copyButton) {
        event.preventDefault();
        const block = copyButton.closest(".mdx-codeblock");
        const pre = block?.querySelector("pre");
        const text = pre?.innerText ?? "";
        navigator.clipboard
          .writeText(text)
          .then(() => {
            copyButton.dataset.copied = "true";
            window.setTimeout(() => {
              if (copyButton.isConnected) copyButton.dataset.copied = "false";
            }, 2000);
          })
          .catch((error) => console.error("Failed to copy code:", error));
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (anchor) {
        event.preventDefault();
        const href = anchor.getAttribute("href") || "";
        const id = href.slice(1);
        if (!id) return;
        const element = document.getElementById(id);
        if (element) {
          const offset = 80;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - offset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
          pushAnchor(href);
        }
      }
    };

    root.addEventListener("click", onClick);

    return () => {
      root.removeEventListener("click", onClick);
      for (const instance of mermaidInstances) {
        try {
          unmount(instance);
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }

  $effect(() => {
    const root = container;
    const currentHtml = html;
    if (!root || !currentHtml) return;

    let cleanup: (() => void) | undefined;
    let cancelled = false;

    // Wait for the {@html} block to be committed before enhancing it.
    tick().then(() => {
      if (cancelled || !root.isConnected) return;
      cleanup = enhance(root);
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  });
</script>

{#key html}
  <div bind:this={container} class="mdx-content">
    {@html html}
  </div>
{/key}
