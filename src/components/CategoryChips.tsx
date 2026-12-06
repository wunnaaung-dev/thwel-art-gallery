"use client";

export function CategoryChips({ categories, active, onChange }: {
  categories: string[];
  active: string | null;
  onChange: (c: string | null) => void;
}) {
  const all = [null, ...categories];
  return (
    <div role="group" aria-label="Filter by category" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
      {all.map((c) => {
        const selected = c === active;
        return (
          <button
            key={c ?? "all"}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(c)}
            className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
              selected ? "bg-ink text-white" : "bg-chip text-ink hover:bg-hover"
            }`}
          >
            {c ?? "All"}
          </button>
        );
      })}
    </div>
  );
}
