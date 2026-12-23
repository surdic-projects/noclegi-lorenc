import Image from "next/image";
import Link from "next/link";
import { Users, Ruler, BedDouble, ArrowRight } from "lucide-react";
import type { Room } from "@/lib/data";
import type { Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import AmenityIcon from "./AmenityIcon";
import Reveal from "./Reveal";

export default function RoomDetail({
  room,
  locale,
  reverse = false,
  priority = false,
}: {
  room: Room;
  locale: Locale;
  reverse?: boolean;
  /** The first room's photo is the page's LCP element: load it eagerly. */
  priority?: boolean;
}) {
  const dict = getDictionary(locale);
  return (
    <section id={room.slug} className="scroll-mt-32">
      <Reveal className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
          <div className={`grid grid-cols-2 gap-3 ${reverse ? "lg:order-2" : ""}`}>
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-3xl">
              <Image
                src={room.gallery[0]}
                alt={room.name[locale]}
                fill
                priority={priority}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {room.gallery
              .slice(1, room.type === "apartment" ? 5 : 3)
              .map((src, i) => (
                <div
                  key={src}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <Image
                    src={src}
                    alt={`${room.name[locale]}, ${dict.common.photo} ${i + 2}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
          </div>

          <div className={reverse ? "lg:order-1" : ""}>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-forest-700">
              {room.type === "apartment" ? dict.common.apartment : dict.common.room}
            </span>
            <h2
              className="mt-3 font-display text-[2rem] sm:text-[2.5rem] font-medium text-charcoal-900 leading-[1.08]"
              style={{ letterSpacing: "-0.025em" }}
            >
              {room.name[locale]}
            </h2>
            <p className="mt-4 text-[15.5px] text-charcoal-700 leading-[1.65]">
              {room.description[locale]}
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-sand-100 p-5">
              {[
                { icon: Users, label: dict.accommodation.occupancyLabel, value: `${room.occupancy} ${dict.common.guests}` },
                { icon: Ruler, label: dict.accommodation.sizeLabel, value: `${room.size} ${dict.common.sqm}` },
                { icon: BedDouble, label: dict.accommodation.bedLabel, value: room.bedConfig[locale], wide: true },
              ].map(({ icon: Icon, label, value, wide }) => (
                <div key={label} className={`relative pl-[30px] ${wide ? "col-span-2" : ""}`}>
                  <dt className="text-xs uppercase tracking-wider text-charcoal-600">
                    <Icon size={18} aria-hidden className="absolute left-0 top-0.5 text-forest-700" />
                    {label}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-charcoal-900">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-charcoal-500">
                {dict.accommodation.amenitiesLabel}
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-charcoal-700">
                {room.amenities.map((a) => (
                  <li key={a} className="flex items-center gap-2">
                    <AmenityIcon amenity={a} size={16} className="text-forest-600" />
                    {dict.amenities[a]}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-between rounded-2xl border border-forest-100 bg-white p-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal-500">
                  {dict.accommodation.priceLabel}
                </span>
                <div className="mt-1 font-display text-[1.65rem] font-medium text-forest-800">
                  {dict.common.from} {room.priceFrom} PLN
                  <span className="ml-1 text-[13px] font-sans font-normal text-charcoal-500">
                    {dict.common.perNight}
                  </span>
                </div>
              </div>
              <Link
                href={localePath(locale, "contact")}
                className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-forest-800"
              >
                {dict.common.bookNow}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
      </Reveal>
    </section>
  );
}
