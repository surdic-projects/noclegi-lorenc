"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { site, type Locale, isLocale } from "@/lib/site";

const LABELS: Record<Locale, string> = { pl: "PL", en: "EN", de: "DE" };
const FULL: Record<Locale, string> = {
  pl: "Polski",
  en: "English",
  de: "Deutsch",
};

type Props = {
  locale: Locale;
  variant?: "light" | "dark";
};

export default function LanguageSwitcher({ locale, variant = "dark" }: Props) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (next: Locale) => {
    setOpen(false);
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length && isLocale(segments[0])) {
      segments[0] = next;
    } else {
      segments.unshift(next);
    }
    router.push("/" + segments.join("/"));
  };

  const triggerCls =
    variant === "light"
      ? "text-white/85 hover:text-white hover:bg-white/10"
      : "text-charcoal-700 hover:bg-sand-100";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-colors ${triggerCls}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe size={15} />
        <span>{LABELS[locale]}</span>
        <ChevronDown size={13} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-charcoal-100">
          {site.locales.map((l) => (
            <button
              key={l}
              onClick={() => change(l)}
              className={`flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                l === locale
                  ? "bg-forest-50 text-forest-800 font-semibold"
                  : "text-charcoal-700 hover:bg-sand-100"
              }`}
            >
              <span>{FULL[l]}</span>
              <span className="text-xs opacity-60">{LABELS[l]}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
