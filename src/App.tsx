import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { ThemeProvider } from "./hooks/use-theme";

const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const PortfolioProject = lazy(() => import("./pages/PortfolioProject"));
const About = lazy(() => import("./pages/About"));
const Sertifikat = lazy(() => import("./pages/Sertifikat"));
const SertifikatDetail = lazy(() => import("./pages/SertifikatDetail"));
const NotFound = lazy(() => import("./pages/404"));
const Stats = lazy(() => import("./pages/Stats"));
const Cheatsheet = lazy(() => import("./pages/Cheatsheet"));
const CheatsheetDoc = lazy(() => import("./pages/CheatsheetDoc"));

const queryClient = new QueryClient();

function RouteFallback() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-background text-foreground"
      role="status"
      aria-live="polite"
    >
      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground">
        Loading…
      </span>
    </div>
  );
}

const App = ({ routerWindow }: { routerWindow?: Window } = {}) => (
  <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <HashRouter window={routerWindow}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/cheatsheet" element={<Cheatsheet />} />
            <Route path="/cheatsheet/*" element={<CheatsheetDoc />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<PortfolioProject />} />
            <Route path="/about" element={<About />} />
            <Route path="/sertifikat" element={<Sertifikat />} />
            <Route path="/sertifikat/:slug" element={<SertifikatDetail />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </HashRouter>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;
