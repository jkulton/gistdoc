import { useEffect, useState } from "react";

// Replaces SWR. Responses are cached for the life of the page so moving
// between pages doesn't spend extra requests from GitHub's 60/hour limit.
const cache = new Map<string, Promise<unknown>>();

export function fetchJSON(url: string) {
  let request = cache.get(url);
  if (!request) {
    request = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Request failed: ${res.status} ${url}`);
      return res.json();
    });
    // Don't cache failures, so a later visit can retry.
    request.catch(() => cache.delete(url));
    cache.set(url, request);
  }
  return request;
}

export function useFetch<T>(url: string | null) {
  const [state, setState] = useState<{ data?: T; error?: unknown }>({});

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    setState({});
    fetchJSON(url).then(
      (data) => !cancelled && setState({ data: data as T }),
      (error) => !cancelled && setState({ error })
    );
    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}
