"use client";

import { useCallback, type ImgHTMLAttributes } from "react";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "width" | "height"> & {
  width: number;
  height: number;
  blurDataURL?: string;
  priority?: boolean;
};

/**
 * <img> that reserves its exact aspect ratio, shows a blurred placeholder
 * behind it and fades in once decoded. Static-export friendly (no next/image).
 */
export function FadeImage({ width, height, blurDataURL, priority, className, style, alt, ...rest }: Props) {
  // A ref callback runs before paint, so images that are already in cache
  // show immediately instead of flashing from transparent.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) img.dataset.loaded = "true";
  }, []);

  return (
    <span
      className={`block overflow-hidden bg-chip bg-cover bg-center ${className ?? ""}`}
      style={{
        aspectRatio: `${width} / ${height}`,
        backgroundImage: blurDataURL ? `url("${blurDataURL}")` : undefined,
        ...style,
      }}
    >
      {/* Plain <img>: static export, images are pre-sized by scripts/process-images.mjs */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding="async"
        onLoad={(e) => (e.currentTarget.dataset.loaded = "true")}
        // Above-the-fold images are shown immediately (no fade) so they can be
        // the LCP element before any JavaScript runs.
        className={`block h-full w-full object-cover ${
          priority ? "" : "opacity-0 transition-opacity duration-500 data-[loaded=true]:opacity-100"
        }`}
        {...rest}
      />
    </span>
  );
}
