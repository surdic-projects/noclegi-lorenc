"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Attraction } from "@/lib/data";
import type { Locale } from "@/lib/site";

export default function AttractionCard({
  attraction,
  locale,
  index = 0,
}: {
  attraction: Attraction;
  locale: Locale;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-soft transition-all hover:shadow-card"
    >
      <div className="relative aspect-[5/3] overflow-hidden">
        <Image
          src={attraction.image}
          alt={attraction.title[locale]}
          title={attraction.title[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-800 backdrop-blur">
          {attraction.tag[locale]}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-[1.3rem] font-medium text-charcoal-900 leading-tight">
          {attraction.title[locale]}
        </h3>
        <div className="mt-2 flex items-center gap-1.5 text-[12.5px] text-charcoal-500">
          <MapPin size={13} />
          {attraction.distance[locale]}
        </div>
        <p className="mt-3 text-[14px] leading-[1.65] text-charcoal-700">
          {attraction.summary[locale]}
        </p>
      </div>
    </motion.article>
  );
}
