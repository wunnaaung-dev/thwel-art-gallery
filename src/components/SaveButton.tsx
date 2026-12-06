"use client";

import { useSaved } from "@/lib/useSaved";

export function SaveButton({ slug, title, size = "md", className = "" }: {
  slug: string;
  title: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(slug);
  const sizing = size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-5 text-base";

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove “${title}” from saved` : `Save “${title}”`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-colors ${sizing} ${
        saved ? "bg-ink text-white hover:bg-black" : "bg-accent text-white hover:bg-accent-dark"
      } ${className}`}
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}
