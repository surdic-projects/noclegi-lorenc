import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/json-ld";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  return buildMetadata({ locale: safe, page: "gallery" });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  return (
    <>
      <JsonLd graph={pageGraph(safe, "gallery")} />
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={dict.nav.gallery}
            title={dict.gallery.title}
            subtitle={dict.gallery.lead}
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid locale={safe} priorityCount={4} />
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
