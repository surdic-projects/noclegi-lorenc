import { notFound } from "next/navigation";
import { site, isLocale, type Locale } from "@/lib/site";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import CookieConsent from "@/components/CookieConsent";

export function generateStaticParams() {
  return site.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const safeLocale = locale as Locale;

  return (
    <>
      {/* Root <html> is set once in app/layout.tsx; sync `lang` per locale here
          so crawlers and screen readers see the actual page language. */}
      <script
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(safeLocale)};`,
        }}
      />
      <StructuredData locale={safeLocale} />
      <Navigation locale={safeLocale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={safeLocale} />
      <CookieConsent locale={safeLocale} />
    </>
  );
}
