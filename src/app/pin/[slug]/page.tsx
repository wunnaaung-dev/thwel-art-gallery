import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { Masonry } from "@/components/Masonry";
import { PinActions } from "@/components/PinActions";
import { PinKeyboard } from "@/components/PinKeyboard";
import { ZoomViewer } from "@/components/ZoomViewer";
import { Avatar } from "@/components/Avatar";
import { ARTIST, altText, formatDate, getPin, imageSrc, imageSrcSet, neighbours, pins, related } from "@/lib/artworks";

export const dynamicParams = false;

export function generateStaticParams() {
  return pins.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/pin/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pin = getPin(slug);
  if (!pin) return {};
  const image = { url: imageSrc(pin.slug, 1800), width: pin.width, height: pin.height, alt: altText(pin) };
  return {
    title: pin.title,
    description: pin.description,
    alternates: { canonical: `/pin/${pin.slug}/` },
    openGraph: {
      type: "article",
      title: `${pin.title} by ${ARTIST}`,
      description: pin.description,
      url: `/pin/${pin.slug}/`,
      images: [image],
      publishedTime: pin.date,
      authors: [ARTIST],
      tags: pin.tags,
    },
    twitter: { card: "summary_large_image", title: pin.title, description: pin.description, images: [image.url] },
  };
}

export default async function PinPage({ params }: PageProps<"/pin/[slug]">) {
  const { slug } = await params;
  const pin = getPin(slug);
  if (!pin) notFound();

  const { prev, next } = neighbours(slug);
  const more = related(slug);

  return (
    <>
      <PinKeyboard prev={prev?.slug} next={next?.slug} />

      <div className="relative mx-auto max-w-[1016px] pt-2">
        <BackButton className="mb-3 md:absolute md:-left-16 md:top-2 md:mb-0" />

        <article className="grid overflow-hidden rounded-detail bg-white shadow-[0_1px_20px_rgba(0,0,0,0.1)] md:grid-cols-2">
          <ZoomViewer
            src={imageSrc(pin.slug, 1800)}
            srcSet={imageSrcSet(pin.slug, [600, 800, 1200, 1800])}
            alt={altText(pin)}
            width={pin.width}
            height={pin.height}
            blurDataURL={pin.blurDataURL}
          />

          <div className="flex flex-col gap-5 p-6 md:p-8">
            <PinActions
              slug={pin.slug}
              title={pin.title}
              text={pin.description}
              downloadUrl={imageSrc(pin.slug, 1800)}
            />

            <div>
              <h1 className="text-[28px] font-semibold leading-tight md:text-4xl">{pin.title}</h1>
              <p className="mt-3 text-base leading-6">{pin.description}</p>
            </div>

            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              <li>
                <span className="inline-flex h-8 items-center rounded-full bg-ink px-3 text-sm font-semibold text-white">
                  {pin.category}
                </span>
              </li>
              {pin.tags.map((t) => (
                <li key={t}>
                  <span className="inline-flex h-8 items-center rounded-full bg-chip px-3 text-sm">#{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex items-center gap-3 pt-2">
              <Avatar size={48} alt="" />
              <div>
                <p className="font-semibold">{ARTIST}</p>
                <p className="text-sm text-muted">
                  <time dateTime={pin.date}>{formatDate(pin.date)}</time>
                </p>
              </div>
            </div>

            <p className="hidden text-xs text-muted md:block">
              Tip: use ← → to browse, Esc to go back. Double-click the drawing to zoom.
            </p>
          </div>
        </article>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more" className="mt-12">
          <h2 id="more" className="mb-4 text-center text-xl font-semibold">
            More like this
          </h2>
          <Masonry items={more} eager={0} deferred />
        </section>
      )}
    </>
  );
}
