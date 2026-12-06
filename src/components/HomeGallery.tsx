"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { categories, pins } from "@/lib/artworks";
import { CategoryChips } from "./CategoryChips";
import { Masonry } from "./Masonry";

export function HomeGallery() {
  const router = useRouter();
  const params = useSearchParams();
  const raw = params.get("c");
  const active = raw && categories.includes(raw) ? raw : null;

  const items = useMemo(() => (active ? pins.filter((p) => p.category === active) : pins), [active]);

  const setCategory = useCallback(
    (c: string | null) => {
      router.replace(c ? `/?c=${encodeURIComponent(c)}` : "/", { scroll: false });
    },
    [router],
  );

  return (
    <>
      <CategoryChips categories={categories} active={active} onChange={setCategory} />
      <div className="mt-4">
        <Masonry items={items} />
      </div>
    </>
  );
}

/** Rendered into the static HTML until the query string is known. */
export function HomeGalleryFallback() {
  return (
    <>
      <CategoryChips categories={categories} active={null} onChange={() => {}} />
      <div className="mt-4">
        <Masonry items={pins} />
      </div>
    </>
  );
}
