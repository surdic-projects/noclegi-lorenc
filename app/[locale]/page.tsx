import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import { asset } from "@/lib/asset";
import { rooms, attractions } from "@/lib/data";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import WhyUs from "@/components/WhyUs";
import RoomCard from "@/components/RoomCard";
import AttractionCard from "@/components/AttractionCard";
import GalleryGrid from "@/components/GalleryGrid";
import Reviews from "@/components/Reviews";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);
  const titles: Record<Locale, string> = {
    pl: "Noclegi nad Soliną — pokoje i apartament w Zawozie",
    en: "Lake Solina Accommodation — rooms & apartment in Zawóz",
    de: "Unterkunft am Solina-See — Zimmer & Apartment in Zawóz",
  };
  return {
    title: titles[safe],
    description: dict.home.heroSubtitle,
    alternates: {
      canonical: localePath(safe),
      languages: {
        pl: "/pl",
        en: "/en",
        de: "/de",
      },
    },
    openGraph: {
      title: titles[safe],
      description: dict.home.heroSubtitle,
      type: "website",
      locale: safe,
      images: [
        {
          url: asset("/photos/house/DJI_0391.JPG"),
          width: 1200,
          height: 630,
          alt: "Noclegi Lorenc — dom w Zawozie z lotu ptaka",
        },
      ],
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  return (
    <>
      <Hero locale={safe} />

      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bieszczady"
            title={dict.home.whyTitle}
            subtitle={dict.home.whySubtitle}
          />
          <div className="mt-14">
            <WhyUs locale={safe} />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.accommodation.title}
            title={dict.home.accommodationTitle}
            subtitle={dict.home.accommodationSubtitle}
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {/* A curated preview: one family room + both apartments. */}
            {[rooms[3], rooms[4], rooms[5]].map((r, i) => (
              <RoomCard key={r.slug} room={r} locale={safe} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href={localePath(safe, "accommodation")}
              className="inline-flex items-center gap-1.5 font-semibold text-forest-700 hover:text-forest-800"
            >
              {dict.common.seeAll} →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.gallery.title}
            title={dict.home.galleryTitle}
            subtitle={dict.home.gallerySubtitle}
          />
          <div className="mt-14">
            <GalleryGrid locale={safe} limit={8} showFilters={false} />
          </div>
          <div className="mt-10 text-center">
            <Link
              href={localePath(safe, "gallery")}
              className="inline-flex items-center gap-1.5 font-semibold text-forest-700 hover:text-forest-800"
            >
              {dict.common.seeAll} →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.attractions.title}
            title={dict.home.attractionsTitle}
            subtitle={dict.home.attractionsSubtitle}
          />
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {attractions.slice(0, 6).map((a, i) => (
              <AttractionCard
                key={a.slug}
                attraction={a}
                locale={safe}
                index={i}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href={localePath(safe, "attractions")}
              className="inline-flex items-center gap-1.5 font-semibold text-forest-700 hover:text-forest-800"
            >
              {dict.common.seeAll} →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="★ 4.9 / 5"
            title={dict.home.reviewsTitle}
          />
          <div className="mt-14">
            <Reviews locale={safe} />
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CtaBand locale={safe} />
        </div>
      </section>
    </>
  );
}
