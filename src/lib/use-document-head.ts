import { useEffect } from "react";

// Replaces next/head for the per-page title and description.
export function useDocumentHead(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute("content", description);
    }
  }, [title, description]);
}
