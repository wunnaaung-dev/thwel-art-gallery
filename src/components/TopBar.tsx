"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { recordNavigation } from "@/lib/history";
import { Avatar } from "./Avatar";
import { HeartIcon } from "./icons";

const tabs = [
  { href: "/", label: "Home", match: (p: string) => p === "/" || p.startsWith("/pin") },
  { href: "/saved/", label: "Saved", match: (p: string) => p.startsWith("/saved") },
  { href: "/about/", label: "About", match: (p: string) => p.startsWith("/about") },
];

export function TopBar() {
  const pathname = usePathname() ?? "/";
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else recordNavigation();
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1800px] items-center gap-1 px-4">
        <Link
          href="/"
          aria-label="Thwel's — home"
          className="mr-1 grid size-12 shrink-0 place-items-center rounded-full hover:bg-chip"
        >
          <Avatar size={32} alt="" priority />
        </Link>
        {tabs.map((t) => {
          const active = t.match(pathname);
          return (
            <Link
              key={t.href}
              href={t.href}
              aria-current={active ? "page" : undefined}
              className={`inline-flex h-12 items-center rounded-full px-4 text-base font-semibold transition-colors ${
                active ? "bg-ink text-white" : "text-ink hover:bg-chip"
              } ${t.label === "About" ? "max-sm:hidden" : ""}`}
            >
              {t.label}
            </Link>
          );
        })}
        <div className="flex-1" />
        <Link
          href="/saved/"
          aria-label="Saved drawings"
          className="grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-chip"
        >
          <HeartIcon width={22} height={22} />
        </Link>
      </nav>
    </header>
  );
}
