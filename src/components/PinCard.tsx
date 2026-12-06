import Link from "next/link";
import { CARD_SIZES, altText, imageSrc, imageSrcSet, type Pin } from "@/lib/artworks";
import { FadeImage } from "./FadeImage";
import { SaveButton } from "./SaveButton";

export function PinCard({ pin, priority = false }: { pin: Pin; priority?: boolean }) {
  return (
    <article className="group relative">
      <Link href={`/pin/${pin.slug}/`} className="block rounded-card">
        <span className="relative block overflow-hidden rounded-card">
          <FadeImage
            src={imageSrc(pin.slug, 600)}
            srcSet={imageSrcSet(pin.slug, [400, 600])}
            sizes={CARD_SIZES}
            alt={altText(pin)}
            width={pin.width}
            height={pin.height}
            blurDataURL={pin.blurDataURL}
            priority={priority}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-black/35 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
          />
        </span>
        <span className="mt-2 block truncate px-1 text-[13px] font-semibold leading-5">{pin.title}</span>
      </Link>
      {/* Sibling of the link (not nested) so the markup stays valid. */}
      <SaveButton
        slug={pin.slug}
        title={pin.title}
        size="sm"
        className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 aria-pressed:opacity-100"
      />
    </article>
  );
}
