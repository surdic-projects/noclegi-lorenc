import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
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
  const dict = getDictionary(safe);
  return buildMetadata({
    locale: safe,
    page: "gallery",
    title: dict.seo.galleryTitle,
    description: dict.seo.galleryDescription,
    image: {
      src: "/photos/house/DJI_0357.JPG",
      alt: dict.gallery.title,
    },
  });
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
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.nav.gallery}
            title={dict.gallery.title}
            subtitle={dict.gallery.lead}
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid locale={safe} />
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
