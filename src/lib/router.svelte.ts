function normalizePath(pathname: string) {
  let path = pathname || "/";
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path;
}

function parseLocation(location: { pathname: string; search: string; hash: string }) {
  return {
    path: normalizePath(location.pathname),
    search: location.search || "",
    anchor: location.hash || "",
  };
}

const empty = { path: "/", search: "", anchor: "" };

const initial =
  typeof window === "undefined"
    ? empty
    : parseLocation({
        pathname: window.location.pathname,
        search: window.location.search,
        hash: window.location.hash,
      });

let path = $state(initial.path);
let search = $state(initial.search);
let anchor = $state(initial.anchor);

/** Set the route path during SSR/prerender before rendering. */
export function setServerPath(next: string) {
  const parsed = parseLocation({
    pathname: next.split("?")[0] || "/",
    search: next.includes("?") ? "?" + next.split("?")[1] : "",
    hash: "",
  });
  path = parsed.path;
  search = parsed.search;
  anchor = parsed.anchor;
}

function sync() {
  const parsed = parseLocation({
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  });
  path = parsed.path;
  search = parsed.search;
  anchor = parsed.anchor;
}

if (typeof window !== "undefined") {
  window.addEventListener("popstate", sync);
}

export const router = {
  get path() {
    return path;
  },
  get search() {
    return search;
  },
  get anchor() {
    return anchor;
  },
};

export function navigate(to: string) {
  if (typeof window === "undefined") return;
  const url = new URL(to, window.location.origin);
  if (url.origin !== window.location.origin) {
    window.location.href = to;
    return;
  }
  const target = url.pathname + url.search + url.hash;
  const current =
    window.location.pathname + window.location.search + window.location.hash;
  if (target === current) {
    sync();
  } else {
    window.history.pushState(null, "", target);
    sync();
  }
  if (url.hash) {
    requestAnimationFrame(() => {
      document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView();
    });
  } else {
    window.scrollTo(0, 0);
  }
}

/** Push an in-page anchor onto the current path without re-routing. */
export function pushAnchor(href: string) {
  if (typeof window === "undefined") return;
  const base = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(null, "", `${base}${href}`);
  anchor = href;
}

/** Intercept same-origin internal links for SPA navigation once the app is mounted. */
export function installLinkInterception() {
  if (typeof document === "undefined") return () => {};

  const onClick = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const target = event.target as Element | null;
    const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const rawHref = link.getAttribute("href") || "";
    if (
      !rawHref ||
      rawHref.startsWith("#") ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("javascript:")
    ) {
      return;
    }

    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin) return;
    // Static assets (PDF certificates, images, etc.) must hit the network.
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return;

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  };

  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
