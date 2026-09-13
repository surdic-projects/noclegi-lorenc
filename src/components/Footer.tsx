import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import CookieSettingsButton from "./CookieSettingsButton";

type Props = { locale: Locale };

export default function Footer({ locale }: Props) {
  const dict = getDictionary(locale);
  const links = [
    { href: localePath(locale), label: dict.nav.home },
    { href: localePath(locale, "accommodation"), label: dict.nav.accommodation },
    { href: localePath(locale, "gallery"), label: dict.nav.gallery },
    { href: localePath(locale, "attractions"), label: dict.nav.attractions },
    { href: localePath(locale, "pricing"), label: dict.nav.pricing },
    { href: localePath(locale, "contact"), label: dict.nav.contact },
  ];

  return (
    <footer className="bg-forest-900 text-forest-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3
              className="font-display text-[1.75rem] font-medium text-white leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              Noclegi Jolanta i Adam Lorenc
            </h3>
            <p className="mt-3 max-w-md text-[14.5px] text-forest-100/80 leading-[1.65]">
              {dict.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white">
              {dict.footer.quickLinks}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-forest-100/80 transition-colors hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.22em] text-white">
              {dict.footer.contactTitle}
            </h4>
            <ul className="mt-4 space-y-3 text-forest-100/80">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <div>
                  <a
                    href={site.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {site.address.street}
                    <br />
                    {site.address.postal} {site.address.city}
                    <br />
                    {site.address.region}, {site.address.country}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0" />
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="transition-colors hover:text-white"
                >
                  {site.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0" />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-white"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-forest-100/60">
          <p>
            © {new Date().getFullYear()} {site.name}. {dict.footer.legal}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/lody/"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <span aria-hidden>🍦</span> Lody tajskie Zawóz
            </Link>
            <CookieSettingsButton
              label={dict.cookies.settingsLabel}
              className="hover:text-white transition-colors"
            />
            <Link
              href={localePath(locale, "contact")}
              className="hover:text-white transition-colors"
            >
              {dict.common.writeUs}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
