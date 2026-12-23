"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

type Props = {
  locale: Locale;
};

// Links end in "/", usePathname may not: compare without it.
function withoutTrailingSlash(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

export default function Navigation({ locale }: Props) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const links = [
    { href: localePath(locale), label: dict.nav.home },
    { href: localePath(locale, "accommodation"), label: dict.nav.accommodation },
    { href: localePath(locale, "gallery"), label: dict.nav.gallery },
    { href: localePath(locale, "attractions"), label: dict.nav.attractions },
    { href: localePath(locale, "pricing"), label: dict.nav.pricing },
    { href: localePath(locale, "contact"), label: dict.nav.contact },
  ];

  const isActive = (href: string) =>
    href === localePath(locale)
      ? withoutTrailingSlash(pathname) === withoutTrailingSlash(href)
      : withoutTrailingSlash(pathname).startsWith(withoutTrailingSlash(href));

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 bg-cream-50/95 backdrop-blur-md shadow-soft border-b border-sand-200/50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href={localePath(locale)}
            className="flex flex-col leading-tight"
          >
            <span
              className="font-display text-[1.05rem] sm:text-[1.15rem] font-semibold tracking-tight text-forest-900"
            >
              Noclegi Lorenc
            </span>
            <span
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-forest-700/80"
            >
              Zawóz · Bieszczady
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-[13.5px] font-medium tracking-[0.005em] transition-colors ${
                  isActive(l.href)
                    ? "text-forest-800"
                    : "text-charcoal-700 hover:text-forest-800"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher locale={locale} />
            <a
              href={`tel:${site.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all bg-forest-50 text-forest-800 hover:bg-forest-100"
            >
              <Phone size={14} />
              {site.phone}
            </a>
            <Link
              href={localePath(locale, "contact")}
              className="hidden lg:inline-flex items-center rounded-full px-5 py-2 text-[13px] font-semibold shadow-soft transition-all bg-forest-800 text-white hover:bg-forest-900"
            >
              {dict.nav.bookNow}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 -mr-2 rounded-md text-charcoal-800"
              aria-label={mobileOpen ? dict.common.close : dict.common.menu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Always in the DOM so it can animate both ways; inert (unfocusable) while closed. */}
      <div
        id="mobile-menu"
        inert={!mobileOpen}
        className={`grid lg:hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
          mobileOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-white border-t border-charcoal-100">
            <div className="mx-auto max-w-7xl px-4 py-6 space-y-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`block rounded-lg px-4 py-3 text-[15px] font-medium ${
                    isActive(l.href)
                      ? "bg-forest-50 text-forest-800"
                      : "text-charcoal-700 hover:bg-sand-100"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href={localePath(locale, "contact")}
                className="mt-3 block rounded-full bg-forest-800 px-4 py-3 text-center text-[14px] font-semibold text-white"
              >
                {dict.nav.bookNow}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
