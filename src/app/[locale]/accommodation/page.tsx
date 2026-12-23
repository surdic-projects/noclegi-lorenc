import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/json-ld";
import JsonLd from "@/components/JsonLd";
import { rooms } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import RoomDetail from "@/components/RoomDetail";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  return buildMetadata({ locale: safe, page: "accommodation" });
}

export default async function AccommodationPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  return (
    <>
      <JsonLd graph={pageGraph(safe, "accommodation")} />
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={dict.nav.accommodation}
            title={dict.accommodation.title}
            subtitle={dict.accommodation.lead}
          />
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {rooms.map((room, i) => (
            <RoomDetail
              key={room.slug}
              room={room}
              locale={safe}
              reverse={i % 2 === 1}
              priority={i === 0}
            />
          ))}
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
