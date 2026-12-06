import { artworks as rawArtworks, type Artwork } from "@/data/artworks";
import metaJson from "@/data/artwork-meta.json";

export type ArtworkMeta = { width: number; height: number; blurDataURL: string };
export type Pin = Artwork & ArtworkMeta;

export const ARTIST = "Thwel";

const meta = metaJson as Record<string, ArtworkMeta>;
const FALLBACK: ArtworkMeta = { width: 3, height: 4, blurDataURL: "" };

/** All artworks, newest first, joined with their generated image metadata. */
export const pins: Pin[] = rawArtworks
  .map((a) => ({ ...a, ...(meta[a.slug] ?? FALLBACK) }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getPin = (slug: string) => pins.find((p) => p.slug === slug);

export const categories = Array.from(new Set(pins.map((p) => p.category)));

export type ImageWidth = 400 | 600 | 800 | 1200 | 1800;
export const imageSrc = (slug: string, size: ImageWidth) => `/artworks/${slug}-${size}.webp`;
export const imageSrcSet = (slug: string, sizes: ImageWidth[]) =>
  sizes.map((w) => `${imageSrc(slug, w)} ${w}w`).join(", ");

/** Rendered width of a masonry card: 2/3/4/5 columns, 16px padding + gaps. */
export const CARD_SIZES =
  "(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw";

export const altText = (p: Pick<Artwork, "title" | "description">) =>
  `${p.title} — ${p.description}`;

/** Same category first (newest first), then everything else; current excluded. */
export function related(slug: string): Pin[] {
  const current = getPin(slug);
  const others = pins.filter((p) => p.slug !== slug);
  if (!current) return others;
  return [
    ...others.filter((p) => p.category === current.category),
    ...others.filter((p) => p.category !== current.category),
  ];
}

export function neighbours(slug: string) {
  const i = pins.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? pins[i - 1] : undefined,
    next: i >= 0 && i < pins.length - 1 ? pins[i + 1] : undefined,
  };
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));
