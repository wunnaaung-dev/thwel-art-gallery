"use client";

import { useMemo } from "react";
import type { Pin } from "@/lib/artworks";
import { COLUMN_LAYOUTS, useColumns } from "@/lib/useColumns";
import { PinCard } from "./PinCard";

// Space taken by the title line under each image, in "image widths".
const CAPTION = 0.12;

/** Greedy shortest-column placement. Keeps reading order left-to-right. */
function distribute(items: Pin[], columns: number): Pin[][] {
  const cols: Pin[][] = Array.from({ length: columns }, () => []);
  const heights = new Array(columns).fill(0);
  for (const item of items) {
    let shortest = 0;
    for (let i = 1; i < columns; i++) if (heights[i] < heights[shortest] - 1e-6) shortest = i;
    cols[shortest].push(item);
    heights[shortest] += item.height / item.width + CAPTION;
  }
  return cols;
}

function Grid({ items, columns, className, eager }: {
  items: Pin[];
  columns: number;
  className?: string;
  eager: number;
}) {
  const cols = useMemo(() => distribute(items, columns), [items, columns]);
  const eagerSet = new Set(items.slice(0, eager).map((p) => p.slug));
  return (
    <div className={`gap-4 items-start ${className ?? "flex"}`}>
      {cols.map((col, i) => (
        <ul key={i} className="flex min-w-0 flex-1 flex-col gap-4">
          {col.map((p) => (
            <li key={p.slug}>
              <PinCard pin={p} priority={eagerSet.has(p.slug)} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function Masonry({ items, eager = 5, deferred = false }: {
  items: Pin[];
  eager?: number;
  /**
   * Below-the-fold grids: skip the per-breakpoint static HTML and render only
   * once the column count is known in the browser (keeps pages light).
   */
  deferred?: boolean;
}) {
  const columns = useColumns();

  if (deferred && columns === null) return <div className="min-h-[50vh]" aria-busy="true" />;

  // Same keyed list in both states, so the active grid is preserved (not
  // remounted) when hydration swaps the CSS-only layouts for the measured one.
  return (
    <>
      {COLUMN_LAYOUTS.map((l) =>
        columns === null || columns === l.columns ? (
          <Grid
            key={l.columns}
            items={items}
            columns={l.columns}
            className={columns === null ? l.className : "flex"}
            eager={eager}
          />
        ) : null,
      )}
    </>
  );
}
