"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "./icons";
import { goBack } from "./PinKeyboard";

export function BackButton({ className = "" }: { className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => goBack(router)}
      aria-label="Go back"
      className={`grid size-12 place-items-center rounded-full text-ink transition-colors hover:bg-chip ${className}`}
    >
      <ArrowLeftIcon width={24} height={24} />
    </button>
  );
}
