import { notFound } from "next/navigation";
import { site, isLocale, type Locale } from "@/lib/site";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";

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
      <StructuredData />
      <Navigation locale={safeLocale} />
      <main className="min-h-screen">{children}</main>
      <Footer locale={safeLocale} />
    </>
  );
}
