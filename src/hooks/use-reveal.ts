import { useEffect, useRef, useState } from "react";

interface UseRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

function isPrerendered(): boolean {
  if (typeof window === "undefined") return true;
  return document.getElementById("root")?.hasAttribute("data-prerendered") ?? false;
}

export function useReveal({
  threshold = 0.1,
  rootMargin = "0px",
  triggerOnce = true,
}: UseRevealOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  // Prerendered HTML is already fully visible — start visible to avoid a
  // flash of hidden content and to keep hydration markup identical.
  const [isVisible, setIsVisible] = useState(isPrerendered);

  useEffect(() => {
    if (isVisible) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(el);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, isVisible]);

  return { ref, isVisible };
}
