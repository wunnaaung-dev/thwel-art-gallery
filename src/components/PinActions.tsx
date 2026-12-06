"use client";

import { useEffect, useState } from "react";
import { DownloadIcon, ShareIcon } from "./icons";
import { SaveButton } from "./SaveButton";

const iconBtn =
  "grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-chip";

export function PinActions({ slug, title, text, downloadUrl }: {
  slug: string;
  title: string;
  text: string;
  downloadUrl: string;
}) {
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if ((err as DOMException)?.name === "AbortError") return; // user closed the sheet
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setToast("Link copied");
    } catch {
      setToast("Couldn’t copy the link");
    }
  }

  return (
    <div className="flex items-center gap-1">
      <button type="button" onClick={share} aria-label="Share" className={iconBtn}>
        <ShareIcon />
      </button>
      <a href={downloadUrl} download={`thwel-${slug}.webp`} aria-label="Download image" className={iconBtn}>
        <DownloadIcon />
      </a>
      <div className="flex-1" />
      <SaveButton slug={slug} title={title} />

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition-all duration-200 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {toast}
      </div>
    </div>
  );
}
