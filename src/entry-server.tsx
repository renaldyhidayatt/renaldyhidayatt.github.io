import { StrictMode, Suspense } from "react";
import ReactDOMServer from "react-dom/server";
import { HashRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./hooks/use-theme";
import ScrollProgress from "./components/ScrollProgress";
import Index from "./pages/Index";
import { PrerenderContext } from "./lib/prerender";

/**
 * Minimal browser-window stub so HashRouter renders the same hash hrefs on the
 * server as it does in the browser (`#/portfolio`, `#/blog`, ...).
 */
const ssrWindow = {
  location: {
    hash: "#/",
    href: "https://renaldyhidayatt.github.io/#/",
    pathname: "/",
    search: "",
    origin: "https://renaldyhidayatt.github.io",
  },
  history: {
    state: null,
    replaceState() {},
    pushState() {},
    go() {},
  },
  document: {
    querySelector: () => null,
  },
  addEventListener() {},
  removeEventListener() {},
} as unknown as Window;

export function render() {
  const queryClient = new QueryClient();

  return ReactDOMServer.renderToString(
    <StrictMode>
      <PrerenderContext.Provider value={true}>
        <ScrollProgress />
        <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <HashRouter window={ssrWindow}>
            <Suspense fallback={null}>
              <Routes>
                <Route path="/" element={<Index />} />
              </Routes>
            </Suspense>
          </HashRouter>
          </QueryClientProvider>
        </ThemeProvider>
      </PrerenderContext.Provider>
    </StrictMode>
  );
}
