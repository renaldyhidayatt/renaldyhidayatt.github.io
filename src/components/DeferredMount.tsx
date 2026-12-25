import { useEffect, useRef, useState, type ReactNode } from "react";

interface DeferredMountProps {
  children: ReactNode;
  /** How far before entering the viewport the content should mount. */
  rootMargin?: string;
  /** Small placeholder height while waiting (prevents scroll anchoring jumps). */
  minHeight?: number;
  className?: string;
}

/**
 * Defers mounting its children until they approach the viewport.
 * Keeps first paint light (less DOM + React work) without changing the
 * final markup once the user scrolls.
 */
function isPrerendered(): boolean {
  if (typeof window === "undefined") return true;
  return document.getElementById("root")?.hasAttribute("data-prerendered") ?? false;
}

export default function DeferredMount({
  children,
  rootMargin = "120px 0px",
  minHeight = 120,
  className,
}: DeferredMountProps) {
  // Prerendered HTML ships with all content mounted; keep it mounted on hydration.
  const [shown, setShown] = useState(isPrerendered);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shown) return;
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shown, rootMargin]);

  return (
    <div
      ref={ref}
      className={className}
      style={shown ? undefined : { minHeight }}
    >
      {shown ? children : null}
    </div>
  );
}
