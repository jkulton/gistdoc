import { useSyncExternalStore } from "react";

// A minimal client-side router: two routes don't need a routing library.

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("popstate", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", listener);
  };
}

export function navigate(to: string) {
  history.pushState(null, "", to);
  window.scrollTo(0, 0);
  listeners.forEach((listener) => listener());
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => location.pathname);
}
