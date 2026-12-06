import { Suspense } from "react";
import { HomeGallery, HomeGalleryFallback } from "@/components/HomeGallery";

export default function HomePage() {
  return (
    <>
      <h1 className="sr-only">Thwel&apos;s — drawings</h1>
      <div className="pt-2">
        {/* useSearchParams (?c=) is only known in the browser on a static site. */}
        <Suspense fallback={<HomeGalleryFallback />}>
          <HomeGallery />
        </Suspense>
      </div>
    </>
  );
}
