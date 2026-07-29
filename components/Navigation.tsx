"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import LanguageSwitcher from "./LanguageSwitcher";

type Props = {
  locale: Locale;
};

export default function Navigation({ locale }: Props) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // The home page is the only one that floats over a dark hero image.
  // Inner pages already have light section backgrounds, so the header
  // would be white-on-white if we let it stay transparent.
  const transparent = pathname === localePath(locale);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // The header is "solid" whenever the page is not a transparent-over-hero
  // layout, OR the user has scrolled, OR the mobile menu is open.
  const solid = !transparent || scrolled || mobileOpen;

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
      ? pathname === href
      : pathname.startsWith(href);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        solid
          ? "bg-cream-50/95 backdrop-blur-md shadow-soft border-b border-sand-200/50"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between gap-6">
          <Link
            href={localePath(locale)}
            className="flex flex-col leading-tight"
          >
            <span
              className={`font-display text-[1.05rem] sm:text-[1.15rem] font-semibold tracking-tight transition-colors ${
                solid ? "text-forest-900" : "text-white"
              }`}
            >
              Noclegi Lorenc
            </span>
            <span
              className={`text-[10px] sm:text-[11px] uppercase tracking-[0.22em] transition-colors ${
                solid ? "text-forest-700/80" : "text-white/80"
              }`}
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
                    ? solid
                      ? "text-forest-800"
                      : "text-white"
                    : solid
                      ? "text-charcoal-700 hover:text-forest-800"
                      : "text-white/85 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher
              locale={locale}
              variant={solid ? "dark" : "light"}
            />
            <Link
              href={`tel:${site.phoneRaw}`}
              className={`hidden md:inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all ${
                solid
                  ? "bg-forest-50 text-forest-800 hover:bg-forest-100"
                  : "bg-white/15 text-white backdrop-blur hover:bg-white/25"
              }`}
            >
              <Phone size={14} />
              {site.phone}
            </Link>
            <Link
              href={localePath(locale, "contact")}
              className={`hidden lg:inline-flex items-center rounded-full px-5 py-2 text-[13px] font-semibold shadow-soft transition-all ${
                solid
                  ? "bg-forest-800 text-white hover:bg-forest-900"
                  : "bg-sand-500 text-white hover:bg-sand-600"
              }`}
            >
              {dict.nav.bookNow}
            </Link>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden p-2 -mr-2 rounded-md transition-colors ${
                solid ? "text-charcoal-800" : "text-white"
              }`}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-t border-charcoal-100"
          >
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
