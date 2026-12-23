import { notFound } from "next/navigation";
import { site, isLocale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";
import { businessGraph } from "@/lib/json-ld";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import CookieConsent from "@/components/CookieConsent";

export function generateStaticParams() {
  return site.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

// Root layout of the localized pages: <html lang> is right in the static HTML.
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <a href="#main" className="skip-link">
          {dict.common.skipToContent}
        </a>
        <JsonLd graph={businessGraph(locale)} />
        <Navigation locale={locale} />
        <main id="main" className="min-h-screen">
          {children}
        </main>
        <Footer locale={locale} />
        <CookieConsent locale={locale} />
      </body>
    </html>
  );
}
