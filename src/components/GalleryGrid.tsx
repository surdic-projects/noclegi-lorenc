"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

type Filter = "all" | GalleryItem["category"];

export default function GalleryGrid({
  locale,
  limit,
  showFilters = true,
}: {
  locale: Locale;
  limit?: number;
  showFilters?: boolean;
}) {
  const dict = getDictionary(locale);
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = galleryItems.filter(
    (i) => filter === "all" || i.category === filter
  );
  const items = limit ? filtered.slice(0, limit) : filtered;

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: dict.gallery.filters.all },
    { id: "rooms", label: dict.gallery.filters.rooms },
    { id: "apartment", label: dict.gallery.filters.apartment },
    { id: "kitchen", label: dict.gallery.filters.kitchen },
    { id: "house", label: dict.gallery.filters.house },
    { id: "aerial", label: dict.gallery.filters.aerial },
  ];

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                filter === f.id
                  ? "bg-forest-800 text-white shadow-soft"
                  : "bg-white text-charcoal-700 ring-1 ring-sand-200 hover:bg-cream-100"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
        {items.map((item, i) => (
          <motion.button
            key={item.src}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: (i % 8) * 0.04 }}
            onClick={() => setOpenIndex(i)}
            className={`group relative overflow-hidden rounded-2xl bg-charcoal-100 ${
              item.span === "tall"
                ? "row-span-2"
                : item.span === "wide"
                  ? "col-span-2"
                  : ""
            }`}
          >
            <Image
              src={item.src}
              alt={item.alt[locale]}
              title={item.alt[locale]}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && items[openIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/90 p-4"
            onClick={() => setOpenIndex(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-sand-300"
              onClick={() => setOpenIndex(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-h-[85vh] w-full max-w-5xl aspect-[3/2]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[openIndex].src}
                alt={items[openIndex].alt[locale]}
                title={items[openIndex].alt[locale]}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
