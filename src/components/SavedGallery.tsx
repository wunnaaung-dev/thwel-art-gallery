"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { pins } from "@/lib/artworks";
import { useSaved } from "@/lib/useSaved";
import { Masonry } from "./Masonry";

const noop = () => () => {};

export function SavedGallery() {
  const { saved } = useSaved();
  // false in the static HTML and during hydration, true afterwards.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);

  // Keep the order in which drawings were saved (most recent first).
  const items = useMemo(
    () => saved.map((s) => pins.find((p) => p.slug === s)).filter((p) => p !== undefined),
    [saved],
  );

  if (!hydrated) return <div className="min-h-[50vh]" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-6 py-16 text-center">
        <p className="text-lg text-muted">Save drawings you like to see them here</p>
        <Link
          href="/"
          className="inline-flex h-12 items-center rounded-full bg-chip px-5 font-semibold hover:bg-hover"
        >
          Browse the gallery
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-4 text-center text-sm text-muted">
        {items.length} {items.length === 1 ? "drawing" : "drawings"}
      </p>
      <Masonry items={items} />
    </>
  );
}
