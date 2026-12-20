import { useEffect } from "react";
import { usePathname } from "./lib/router";
import { matchRoute } from "./lib/routes";
import Home from "./pages/home";
import GistPage from "./pages/gist-page";
import NotFound from "./pages/not-found";

export default function App() {
  const route = matchRoute(usePathname());
  const canonicalPath = route.page === "gist" ? route.canonicalPath : undefined;

  // Normalize /:username/:gist_id to /:gist_id, as the old Next redirect did.
  useEffect(() => {
    if (canonicalPath) {
      history.replaceState(null, "", `${canonicalPath}${location.search}${location.hash}`);
    }
  }, [canonicalPath]);

  if (route.page === "home") return <Home />;
  if (route.page === "not-found") return <NotFound />;
  return <GistPage key={route.gistId} gistId={route.gistId} />;
}
