import { useEffect } from "react";

// Replaces next/head for the per-page title and description. Without a
// description the site name is used, so one page's description never
// lingers on the next (matching the old Next.js pages).
export function useDocumentHead(title: string, description = "Gistdoc") {
  useEffect(() => {
    document.title = title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description);
  }, [title, description]);
}
