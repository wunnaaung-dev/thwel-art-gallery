"use client";

import { TransformComponent, TransformWrapper, useControls, useTransformComponent } from "react-zoom-pan-pinch";
import { FadeImage } from "./FadeImage";
import { MinusIcon, PlusIcon, ResetIcon } from "./icons";

const MIN = 1;
const MAX = 4;

function Controls() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  const scale = useTransformComponent(({ state }) => state.scale);
  const btn =
    "grid size-10 place-items-center rounded-full bg-white text-ink shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-colors hover:bg-chip disabled:opacity-40 disabled:hover:bg-white";

  return (
    <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
      <span aria-live="polite" className="sr-only">
        Zoom {Math.round(scale * 100)}%
      </span>
      <button type="button" className={btn} aria-label="Zoom out" disabled={scale <= MIN + 0.01} onClick={() => zoomOut(0.5)}>
        <MinusIcon />
      </button>
      <button type="button" className={btn} aria-label="Zoom in" disabled={scale >= MAX - 0.01} onClick={() => zoomIn(0.5)}>
        <PlusIcon />
      </button>
      <button type="button" className={btn} aria-label="Reset zoom" disabled={scale <= MIN + 0.01} onClick={() => resetTransform()}>
        <ResetIcon />
      </button>
    </div>
  );
}

export function ZoomViewer({ src, srcSet, alt, width, height, blurDataURL }: {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-chip" style={{ aspectRatio: `${width} / ${height}` }}>
      <TransformWrapper
        minScale={MIN}
        maxScale={MAX}
        limitToBounds
        centerZoomedOut
        doubleClick={{ mode: "toggle", step: 1 }}
        // Plain scrolling keeps scrolling the page; Ctrl/⌘ + wheel or a trackpad pinch zooms.
        wheel={{ activationKeys: ["Control", "Meta"], step: 0.2 }}
        // At 1× let touch drags scroll the page instead of being swallowed.
        panning={{ releaseAtBounds: true }}
      >
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%", cursor: "zoom-in" }}
          contentStyle={{ width: "100%", height: "100%" }}
        >
          <FadeImage
            src={src}
            srcSet={srcSet}
            sizes="(min-width: 1048px) 508px, (min-width: 768px) 50vw, 100vw"
            alt={alt}
            width={width}
            height={height}
            blurDataURL={blurDataURL}
            priority
            draggable={false}
            className="h-full w-full"
          />
        </TransformComponent>
        <Controls />
      </TransformWrapper>
    </div>
  );
}
