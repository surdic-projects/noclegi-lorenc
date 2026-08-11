"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Users, Ruler, ArrowRight } from "lucide-react";
import type { Room } from "@/lib/data";
import { getDictionary, localePath } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

type Props = {
  room: Room;
  locale: Locale;
  index?: number;
};

export default function RoomCard({ room, locale, index = 0 }: Props) {
  const dict = getDictionary(locale);
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
    >
      <Link
        href={`${localePath(locale, "accommodation")}#${room.slug}`}
        aria-label={room.name[locale]}
        className="absolute inset-0 z-10"
      />
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.image}
          alt={room.name[locale]}
          title={room.name[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {room.type === "apartment" && (
          <span className="absolute top-4 left-4 rounded-full bg-sand-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
            {dict.common.apartment}
          </span>
        )}
        <div className="absolute bottom-4 right-4 rounded-full bg-white/95 px-3 py-1.5 text-sm font-semibold text-charcoal-900 backdrop-blur">
          {dict.common.from} {room.priceFrom} PLN
          <span className="ml-1 text-[11px] font-normal text-charcoal-500">
            {dict.common.perNight}
          </span>
        </div>
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="font-display text-[1.5rem] font-medium text-charcoal-900 leading-tight">
          {room.name[locale]}
        </h3>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13px] text-charcoal-600">
          <span className="inline-flex items-center gap-1.5">
            <Users size={14} /> {room.occupancy} {dict.common.guests}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ruler size={14} /> {room.size} {dict.common.sqm}
          </span>
        </div>
        <p className="mt-4 text-[14.5px] text-charcoal-700 leading-[1.65] line-clamp-3">
          {room.description[locale]}
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-forest-700">
          {dict.accommodation.checkAvailability}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </motion.article>
  );
}
