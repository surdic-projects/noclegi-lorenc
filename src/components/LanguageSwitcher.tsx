"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { site, type Locale, isLocale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

const LABELS: Record<Locale, string> = { pl: "PL", en: "EN", de: "DE" };
const FULL: Record<Locale, string> = {
  pl: "Polski",
  en: "English",
  de: "Deutsch",
};

type Props = {
  locale: Locale;
};

/** The same page in another language: swap the first path segment, keep the trailing slash. */
function localizedPath(pathname: string, next: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length && isLocale(segments[0])) segments[0] = next;
  else segments.unshift(next);
  return `/${segments.join("/")}/`;
}

export default function LanguageSwitcher({ locale }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const dict = getDictionary(locale);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-charcoal-700 transition-colors hover:bg-sand-100"
        aria-expanded={open}
        aria-controls="language-menu"
      >
        <Globe size={15} aria-hidden />
        {/* The accessible name must contain the visible "PL" (WCAG 2.5.3). */}
        <span className="sr-only">{dict.common.language}: </span>
        <span>{LABELS[locale]}</span>
        <ChevronDown size={13} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {/* Real links, present in the server HTML so crawlers can follow them. */}
      <ul
        id="language-menu"
        className={`absolute right-0 mt-2 w-36 overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-charcoal-100 ${
          open ? "" : "hidden"
        }`}
      >
        {site.locales.map((l) => (
          <li key={l}>
            <Link
              href={localizedPath(pathname, l)}
              hrefLang={l}
              lang={l}
              aria-current={l === locale ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                l === locale
                  ? "bg-forest-50 text-forest-800 font-semibold"
                  : "text-charcoal-700 hover:bg-sand-100"
              }`}
            >
              <span>{FULL[l]}</span>
              <span className="text-xs opacity-60">{LABELS[l]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
