import { ARTIST } from "@/lib/artworks";

const SRC_SET = [64, 128, 256, 512].map((w) => `/avatar/avatar-${w}.webp ${w}w`).join(", ");

/** Round photo of the artist. `size` is the rendered size in CSS pixels. */
export function Avatar({
  size,
  alt = ARTIST,
  priority = false,
  className = "",
}: {
  size: number;
  alt?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    // Plain <img>: static export, avatar sizes are pre-made in public/avatar/
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/avatar/avatar-128.webp"
      srcSet={SRC_SET}
      sizes={`${size}px`}
      width={size}
      height={size}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`shrink-0 rounded-full bg-chip object-cover ${className}`}
    />
  );
}
