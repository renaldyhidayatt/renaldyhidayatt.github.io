export type Theme = "light" | "dark";

function readInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage access errors
  }
  return "dark";
}

let theme = $state<Theme>(readInitialTheme());

export function getTheme(): Theme {
  return theme;
}

export function setTheme(next: Theme) {
  theme = next;
}

export function applyTheme(next: Theme) {
  if (typeof document === "undefined") return;

  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(next);

  try {
    localStorage.setItem("theme", next);
  } catch {
    // ignore storage access errors
  }

  const existingFavicons = document.querySelectorAll('link[rel="icon"]');
  existingFavicons.forEach((favicon) => favicon.remove());

  const favicon = document.createElement("link");
  favicon.rel = "icon";
  favicon.type = "image/x-icon";
  favicon.href = next === "dark" ? "/favicon_dark.ico" : "/favicon_light.ico";
  document.head.appendChild(favicon);
}
