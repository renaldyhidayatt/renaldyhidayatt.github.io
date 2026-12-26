import "./index.css";
import "katex/dist/katex.min.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Unable to find the application root element.");
}

const prerendered = rootElement.hasAttribute("data-prerendered");
const abort = new AbortController();
let started = false;
let interactive = false;
let pendingClick: { id?: string; ariaLabel?: string } | null = null;

const isHomeHash = () => {
  const hash = window.location.hash;
  return hash === "" || hash === "#" || hash === "#/";
};

function replayPendingClick() {
  const pending = pendingClick;
  pendingClick = null;
  if (!pending) return;

  let target: Element | null = pending.id
    ? document.getElementById(pending.id)
    : null;
  if (!target && pending.ariaLabel) {
    target = document.querySelector(`[aria-label="${pending.ariaLabel}"]`);
  }

  if (target) {
    target.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true, view: window })
    );
  }
}

function start(
  options: { restoreScroll?: boolean; resetScroll?: boolean; scrollDelta?: number } = {}
) {
  if (started) return;
  started = true;
  const previousScrollY = window.scrollY;
  abort.abort();

  import("./app-shell")
    .then(({ mountApp }) => {
      if (prerendered) {
        rootElement.removeAttribute("data-prerendered");
        rootElement.innerHTML = "";
      }

      mountApp(rootElement);

      // Let Svelte commit, then replay an early click and restore scroll.
      window.setTimeout(() => {
        interactive = true;
        window.removeEventListener("click", onClickCapture, true);
        replayPendingClick();

        if (options.restoreScroll && isHomeHash()) {
          window.scrollTo(0, Math.max(0, previousScrollY + (options.scrollDelta ?? 0)));
        } else if (options.resetScroll) {
          window.scrollTo(0, 0);
        }
      }, 80);
    })
    .catch((error) => {
      console.error("Failed to load application shell", error);
    });
}

function onClickCapture(event: MouseEvent) {
  if (interactive) return;
  const target = event.target as Element | null;
  if (!target) return;
  // Links navigate via hashchange, which boots the route directly.
  if (target.closest("a[href]")) return;

  // Buttons / tabs in static markup need the SPA: hold the click, boot the app,
  // then replay it once the shell is interactive.
  event.preventDefault();
  event.stopPropagation();
  const el = target.closest<HTMLElement>("[id],[aria-label]");
  pendingClick = el
    ? { id: el.id || undefined, ariaLabel: el.getAttribute("aria-label") || undefined }
    : null;
  start({ restoreScroll: true });
}

if (!prerendered || !isHomeHash()) {
  start({ resetScroll: true });
} else {
  // The static hero is fully visible; boot the app on the first interaction
  // (pointer, keyboard, scroll intent, or hash navigation).
  const startFromPage = (event?: Event) => {
    const target = event?.target as Element | null;
    if (target?.closest?.("a[href]")) return;
    const scrollDelta =
      event instanceof WheelEvent && event.deltaMode === 0 ? event.deltaY : 0;
    start({ restoreScroll: true, scrollDelta });
  };

  window.addEventListener("pointerdown", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("keydown", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("touchstart", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("wheel", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("scroll", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("touchmove", startFromPage, {
    passive: true,
    signal: abort.signal,
  });
  window.addEventListener("click", onClickCapture, true);

  // Always catch hash navigation (nav links, CTAs, back/forward) even if a
  // prior interaction already kicked off the boot.
  window.addEventListener("hashchange", () => {
    if (!started) {
      start({ resetScroll: true });
    }
  });
}

// Register the service worker after load + an idle window in production only,
// so it never blocks first paint or pollutes dev tooling with 404s.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    window.setTimeout(() => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }, 8000);
  });
}
