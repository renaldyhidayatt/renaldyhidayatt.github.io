function parseHash(hash: string) {
  let raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw.startsWith("/")) raw = "/" + raw;

  const queryIndex = raw.indexOf("?");
  const beforeQuery = queryIndex === -1 ? raw : raw.slice(0, queryIndex);
  const search = queryIndex === -1 ? "" : raw.slice(queryIndex);

  const anchorIndex = beforeQuery.indexOf("#");
  const pathname =
    anchorIndex === -1 ? beforeQuery : beforeQuery.slice(0, anchorIndex);
  const anchor = anchorIndex === -1 ? "" : beforeQuery.slice(anchorIndex);

  let path = pathname || "/";
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);

  return { path, search, anchor };
}

const initial =
  typeof window === "undefined"
    ? { path: "/", search: "", anchor: "" }
    : parseHash(window.location.hash);

let path = $state(initial.path);
let search = $state(initial.search);
let anchor = $state(initial.anchor);

function sync() {
  const parsed = parseHash(window.location.hash);
  path = parsed.path;
  search = parsed.search;
  anchor = parsed.anchor;
}

if (typeof window !== "undefined") {
  window.addEventListener("hashchange", sync);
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
  const target = to.startsWith("#") ? to : `#${to}`;
  if (window.location.hash === target) {
    sync();
  } else {
    window.location.hash = target;
  }
}

/** Push an in-page anchor onto the current hash route without re-routing. */
export function pushAnchor(href: string) {
  if (typeof window === "undefined") return;
  const base = `#${path}`;
  window.history.pushState(null, "", `${base}${href}`);
  anchor = href;
}
