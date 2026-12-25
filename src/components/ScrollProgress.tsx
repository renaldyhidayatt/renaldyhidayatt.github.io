import { useEffect, useState } from "react";

/**
 * Solid brutalist bar pinned to the top edge.
 * Starts at 0 and updates on the first scroll/resize — no mount-time layout read.
 */
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const next = scrollable > 0 ? window.scrollY / scrollable : 0;
      setProgress(Math.min(Math.max(next, 0), 1));
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[110] h-[6px]"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left overflow-hidden bg-badge transition-transform duration-100 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          boxShadow: "0 3px 0 var(--shadow)",
          willChange: "transform",
        }}
      >
        <div className="boot-stripes h-full w-full opacity-30" />
      </div>
    </div>
  );
}
