import React, {
  Component,
  StrictMode,
  useEffect,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import ScrollProgress from "./components/ScrollProgress.tsx";

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { hasError: boolean };

class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(_error: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application render error", error, info.componentStack);
  }

  handleReload = () => window.location.reload();

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <section
          className="retro-card w-full max-w-xl p-8 text-center"
          role="alert"
        >
          <p className="retro-badge mx-auto mb-5">
            runtime recovery mode
          </p>
          <h1 className="mb-3 text-2xl font-black tracking-tight">
            The interface hit an unexpected state.
          </h1>
          <p className="mb-6 text-sm text-muted-foreground">
            Refresh the app to recover the latest portfolio shell. Your route and saved theme are preserved.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="retro-btn"
          >
            Reload application
          </button>
        </section>
      </main>
    );
  }
}

function GlobalInteractionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotionPreference = () => {
      root.dataset.motion = reducedMotion.matches ? "reduced" : "full";
    };

    // Only mark keyboard navigation after an actual Tab/Arrow press, so a
    // pointer click doesn't leave stale input-mode state on first paint.
    const markKeyboardNavigation = (event: KeyboardEvent) => {
      if (["Tab", "Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        root.dataset.input = "keyboard";
      }
    };

    const markPointerNavigation = () => {
      root.dataset.input = "pointer";
    };

    syncMotionPreference();

    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", syncMotionPreference);
    } else {
      reducedMotion.addListener(syncMotionPreference);
    }
    window.addEventListener("keydown", markKeyboardNavigation, { passive: true });
    window.addEventListener("pointerdown", markPointerNavigation, { passive: true });

    return () => {
      if (typeof reducedMotion.removeEventListener === "function") {
        reducedMotion.removeEventListener("change", syncMotionPreference);
      } else {
        reducedMotion.removeListener(syncMotionPreference);
      }
      window.removeEventListener("keydown", markKeyboardNavigation);
      window.removeEventListener("pointerdown", markPointerNavigation);
    };
  }, []);

  return null;
}

// ── BootHandoff ────────────────────────────────────────────────────────────
// Retro terminal boot sequence — opt-in via `/?boot=1`, skippable with any key or click.
const BOOT_LOG = [
  { at: 0, tag: "init", text: "mounting retro engine", color: "var(--terminal-muted)" },
  { at: 22, tag: "ok", text: "restoring theme + saved route", color: "var(--terminal-green)" },
  { at: 44, tag: "ok", text: "hydrating projects · notes · cheatsheets", color: "var(--terminal-green)" },
  { at: 64, tag: "ok", text: "warming observability stack", color: "var(--terminal-green)" },
  { at: 84, tag: "go", text: "ready to ship", color: "var(--terminal-yellow)" },
] as const;

function BootHandoff() {
  // Render nothing on the server / initial hydration. Boot only starts when
  // explicitly requested with `?boot=1`.
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const requested = new URLSearchParams(window.location.search).has("boot");
    if (!requested) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setVisible(true);
  }, []);

  // Lock scrolling while the boot screen is mounted.
  useEffect(() => {
    if (!visible) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const startedAt = performance.now();
    const duration = 3200;
    let frame = 0;
    let hideTimeout: number | undefined;
    let finished = false;

    const removeListeners = () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onSkip);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(frame);
      removeListeners();
      setProgress(100);
      setExiting(true);
      hideTimeout = window.setTimeout(() => setVisible(false), 420);
    };

    const onSkip = () => finish();

    const onKeyDown = (event: KeyboardEvent) => {
      if (["Tab", "Shift", "Control", "Alt", "Meta"].includes(event.key)) return;
      finish();
    };

    const tick = (now: number) => {
      const raw = Math.min(Math.max((now - startedAt) / duration, 0), 1);
      // Smoothstep easing — steady start, quick middle, soft landing.
      const eased = raw * raw * (3 - 2 * raw);
      setProgress(eased * 100);

      if (raw < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onSkip);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      removeListeners();
      if (hideTimeout !== undefined) window.clearTimeout(hideTimeout);
    };
  }, [visible]);

  if (!visible) return null;

  const roundedProgress = Math.round(progress);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background px-4 ${
        exiting
          ? "pointer-events-none -translate-y-2 opacity-0"
          : "translate-y-0 opacity-100"
      }`}
      style={{ transition: "opacity 420ms ease-out, transform 420ms ease-out" }}
      aria-hidden="true"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.24), transparent 65%)",
        }}
      />

      <div className="relative w-[min(560px,100%)]">
        <div className="relative">
          {/* Offset accent frame behind the terminal */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 border-2 border-ink bg-accent-light sm:translate-x-3 sm:translate-y-3"
          />

          <div className="retro-terminal relative">
            <div className="retro-terminal-bar">
              <i />
              <i />
              <i />
              <span className="ml-2">renaldy@portfolio:~$</span>
              <span className="ml-auto hidden font-normal tracking-wider sm:inline">
                boot sequence
              </span>
            </div>

            {/* Slow scanline sweep */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
              <div className="boot-scan h-1/2 w-full bg-gradient-to-b from-transparent via-white/[0.05] to-transparent" />
            </div>

            <div className="relative z-20 flex min-h-[176px] flex-col gap-1.5 p-5 font-mono text-[11px] leading-relaxed md:min-h-[188px] md:text-xs">
              {BOOT_LOG.map((line) =>
                progress >= line.at ? (
                  <p key={line.tag + line.text} className="terminal-line flex gap-2">
                    <span className="shrink-0" style={{ color: line.color }}>
                      [{line.tag}]
                    </span>
                    <span className="text-[var(--terminal-text)]">{line.text}</span>
                  </p>
                ) : null
              )}

              <p className="mt-auto flex items-center gap-2 pt-2">
                <span className="text-[var(--terminal-green)]">$</span>
                <span className="text-[var(--terminal-muted)]">./boot --mode=retro</span>
                <span className="terminal-cursor">_</span>
              </p>
            </div>
          </div>
        </div>

        {/* Hard-edged progress bar */}
        <div className="relative mt-8">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            <span>Booting the retro web</span>
            <span className="tabular-nums text-foreground">{roundedProgress}%</span>
          </div>

          <div
            className="h-5 border-2 border-ink bg-surface p-0.5"
            style={{ boxShadow: "3px 3px 0 var(--shadow)" }}
          >
            <div
              className="h-full overflow-hidden bg-badge transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            >
              <div className="boot-stripes h-full w-full opacity-35" />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="inline-block size-1.5 animate-pulse bg-[var(--terminal-green)]" />
              systems online
            </span>
            <span>click or press any key to skip</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ routerWindow }: { routerWindow?: Window } = {}) {
  return (
    <AppErrorBoundary>
      <GlobalInteractionLayer />
      <ScrollProgress />
      <App routerWindow={routerWindow} />
      <BootHandoff />
    </AppErrorBoundary>
  );
}

export default AppShell;

/**
 * Boots the SPA shell (client-rendered — the static hero is intentionally
 * replaced once the user interacts, so below-the-fold sections stay out of
 * the critical path).
 */
export function mountApp(rootElement: HTMLElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <AppShell />
    </StrictMode>
  );
}
