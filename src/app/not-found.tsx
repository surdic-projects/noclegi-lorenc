import type { Metadata } from "next";
import { site } from "@/lib/site";
import { localePath } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { absolute: `Nie znaleziono strony · ${site.shortName}` },
  robots: { index: false },
};

const links = [
  { href: localePath("pl"), label: "Strona główna", lang: "pl" },
  { href: localePath("pl", "accommodation"), label: "Pokoje i apartamenty", lang: "pl" },
  { href: localePath("pl", "contact"), label: "Kontakt i rezerwacja", lang: "pl" },
  { href: localePath("en"), label: "English", lang: "en" },
  { href: localePath("de"), label: "Deutsch", lang: "de" },
];

// Exported as out/404.html, which GitHub Pages serves for unknown addresses.
export default function NotFound() {
  return (
    <html lang="pl" className={fontVariables}>
      <body>
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-forest-700">404</p>
          <h1 className="mt-4 font-display text-[2.5rem] font-medium leading-[1.08] text-charcoal-900">
            Tej strony u nas nie ma
          </h1>
          <p className="mt-4 text-charcoal-600">
            Adres mógł się zmienić. Pokoje, ceny i kontakt znajdziesz tutaj:
          </p>
          <ul className="mt-8 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} hrefLang={l.lang} lang={l.lang} className="font-semibold text-forest-700 underline-offset-4 hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-charcoal-500">
            {site.name} · {site.address.street}, {site.address.city} ·{" "}
            <a href={`tel:${site.phoneRaw}`} className="underline-offset-4 hover:underline">
              {site.phone}
            </a>
          </p>
        </main>
      </body>
    </html>
  );
}
