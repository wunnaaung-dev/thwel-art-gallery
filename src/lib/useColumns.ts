"use client";

import { useSyncExternalStore } from "react";

// 2 / 3 / 4 / 5 columns at 0 / 640 / 1024 / 1280px.
export const COLUMN_LAYOUTS = [
  { columns: 2, className: "flex sm:hidden" },
  { columns: 3, className: "hidden sm:flex lg:hidden" },
  { columns: 4, className: "hidden lg:flex xl:hidden" },
  { columns: 5, className: "hidden xl:flex" },
] as const;

const QUERIES: [string, number][] = [
  ["(min-width: 1280px)", 5],
  ["(min-width: 1024px)", 4],
  ["(min-width: 640px)", 3],
];

function getSnapshot() {
  for (const [q, n] of QUERIES) if (window.matchMedia(q).matches) return n;
  return 2;
}

function subscribe(cb: () => void) {
  const mqls = QUERIES.map(([q]) => window.matchMedia(q));
  mqls.forEach((m) => m.addEventListener("change", cb));
  return () => mqls.forEach((m) => m.removeEventListener("change", cb));
}

/**
 * Current column count, or `null` during prerender / hydration when the
 * viewport is unknown. While `null`, callers render every layout and let CSS
 * media queries show the right one, so there is no layout shift on load.
 */
export function useColumns(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
