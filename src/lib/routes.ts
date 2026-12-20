export type Route =
  | { page: "home" }
  | { page: "gist"; gistId: string; canonicalPath?: string }
  | { page: "not-found" };

/**
 * Maps a pathname to a page. Supports both /:gist_id and
 * /:username/:gist_id (gist IDs are unique, so the username is dropped and
 * `canonicalPath` says where to normalize the URL to).
 */
export function matchRoute(pathname: string): Route {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return { page: "home" };
  if (segments.length === 1) return { page: "gist", gistId: segments[0] };
  if (segments.length === 2) {
    return { page: "gist", gistId: segments[1], canonicalPath: `/${segments[1]}` };
  }
  return { page: "not-found" };
}
