import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { attractions } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import AttractionCard from "@/components/AttractionCard";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);
  return buildMetadata({
    locale: safe,
    page: "attractions",
    title: dict.seo.attractionsTitle,
    description: dict.seo.attractionsDescription,
    image: {
      src: "/photos/house/DJI_0357.JPG",
      alt: dict.attractions.title,
    },
  });
}

export default async function AttractionsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  return (
    <>
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.nav.attractions}
            title={dict.attractions.title}
            subtitle={dict.attractions.lead}
          />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.map((a, i) => (
              <AttractionCard
                key={a.slug}
                attraction={a}
                locale={safe}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CtaBand locale={safe} />
        </div>
      </section>
    </>
  );
}
