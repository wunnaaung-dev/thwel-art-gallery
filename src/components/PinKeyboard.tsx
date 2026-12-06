"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { canGoBack, markReplace } from "@/lib/history";

/**
 * ← / → move between artworks, Esc goes back. Ignored while typing.
 * Arrows replace the history entry, so Esc / Back returns to where the
 * visitor opened the first artwork from.
 */
export function PinKeyboard({ prev, next }: { prev?: string; next?: string }) {
  const router = useRouter();

  useEffect(() => {
    if (prev) router.prefetch(`/pin/${prev}/`);
    if (next) router.prefetch(`/pin/${next}/`);
  }, [prev, next, router]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (e.key === "ArrowLeft" && prev) {
        e.preventDefault();
        markReplace();
        router.replace(`/pin/${prev}/`);
      } else if (e.key === "ArrowRight" && next) {
        e.preventDefault();
        markReplace();
        router.replace(`/pin/${next}/`);
      } else if (e.key === "Escape") {
        e.preventDefault();
        goBack(router);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next, router]);

  return null;
}

export function goBack(router: ReturnType<typeof useRouter>) {
  if (canGoBack()) router.back();
  else router.push("/");
}
