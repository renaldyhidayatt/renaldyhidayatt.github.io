<script lang="ts">
  import { pushAnchor } from "@/lib/router.svelte";

  interface TocItem {
    title: string;
    url: string;
    items: TocItem[];
  }

  let { toc }: { toc: TocItem[] } = $props();

  let activeId = $state("");
  let isScrolling = $state(false);

  $effect(() => {
    if (typeof document === "undefined") return;
    // Re-run when the TOC or scrolling state changes (same behaviour as the
    // original implementation).
    void toc;
    void isScrolling;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolling) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
          }
        });
      },
      {
        rootMargin: "-20% 0% -35% 0%",
        threshold: 0,
      }
    );

    const headingElements = document.querySelectorAll("h2, h3, h4");
    headingElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });

  function handleClick(e: MouseEvent, url: string) {
    e.preventDefault();
    const id = url.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      isScrolling = true;
      activeId = id;

      const offset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setTimeout(() => (isScrolling = false), 800);
      pushAnchor(url);
    }
  }
</script>

{#if toc && toc.length > 0}
  <div
    style="border: 2px solid hsl(var(--border)); box-shadow: 3px 3px 0 hsl(var(--border)); background: hsl(var(--card)); overflow: hidden;"
  >
    <!-- Header stamp -->
    <div
      style="padding: 0.6rem 1rem; background: hsl(var(--foreground)); border-bottom: 2px solid hsl(var(--border)); display: flex; align-items: center; gap: 0.5rem;"
    >
      <span
        style="font-family: var(--font-mono); font-size: 11px; font-weight: 900; letter-spacing: 0.18em; text-transform: uppercase; color: hsl(var(--background));"
      >
        // ON THIS PAGE
      </span>
    </div>

    <!-- TOC nav -->
    <nav style="padding: 0.75rem 0;">
      <ul style="list-style: none; margin: 0; padding: 0;">
        {#each toc as item (item.url)}
          {const isActive = $derived(activeId === item.url.replace("#", ""))}
          <li>
            <a
              href={item.url}
              onclick={(e) => handleClick(e, item.url)}
              style="display: flex; align-items: center; gap: 0.5rem; padding: 0.6rem 1rem; font-family: var(--font-mono); font-size: 13px; font-weight: {isActive
                ? 900
                : 500}; text-decoration: none; color: {isActive
                ? 'hsl(var(--primary))'
                : 'hsl(var(--foreground) / 0.75)'}; background: {isActive
                ? 'hsl(var(--accent) / 0.4)'
                : 'transparent'}; border-left: {isActive
                ? '4px solid hsl(var(--primary))'
                : '4px solid transparent'}; transition: all 0.1s; line-height: 1.5;"
            >
              {item.title}
            </a>

            {#if item.items && item.items.length > 0}
              <ul
                style="list-style: none; margin: 0; padding: 0; border-top: 1px solid hsl(var(--border) / 0.4); border-bottom: 1px solid hsl(var(--border) / 0.4);"
              >
                {#each item.items as subItem (subItem.url)}
                  {const isSubActive = $derived(activeId === subItem.url.replace("#", ""))}
                  <li>
                    <a
                      href={subItem.url}
                      onclick={(e) => handleClick(e, subItem.url)}
                      style="display: block; padding: 0.5rem 1rem 0.5rem 2rem; font-family: var(--font-mono); font-size: 12px; font-weight: {isSubActive
                        ? 800
                        : 400}; text-decoration: none; color: {isSubActive
                        ? 'hsl(var(--primary))'
                        : 'hsl(var(--foreground) / 0.6)'}; background: {isSubActive
                        ? 'hsl(var(--accent) / 0.3)'
                        : 'transparent'}; border-left: {isSubActive
                        ? '4px solid hsl(var(--primary))'
                        : '4px solid transparent'}; transition: all 0.1s;"
                    >
                      {subItem.title}
                    </a>
                  </li>
                {/each}
              </ul>
            {/if}
          </li>
        {/each}
      </ul>
    </nav>
  </div>
{/if}
