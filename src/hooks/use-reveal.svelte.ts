interface UseRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  el: () => Element | undefined | null;
}

function isPrerendered(): boolean {
  if (typeof window === "undefined") return true;
  return document.getElementById("root")?.hasAttribute("data-prerendered") ?? false;
}

export function useReveal({
  threshold = 0.1,
  rootMargin = "0px",
  triggerOnce = true,
  el,
}: UseRevealOptions) {
  // Prerendered HTML is already fully visible — start visible to avoid a
  // flash of hidden content and to keep hydration markup identical.
  let isVisible = $state(isPrerendered());

  $effect(() => {
    if (isVisible) return;
    const node = el();
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      isVisible = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          isVisible = true;
          if (triggerOnce) {
            observer.unobserve(node);
          }
        } else if (!triggerOnce) {
          isVisible = false;
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  });

  return {
    get isVisible() {
      return isVisible;
    },
  };
}
