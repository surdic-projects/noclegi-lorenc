"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { galleryItems, type GalleryItem } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/site";

type Filter = "all" | GalleryItem["category"];

export default function GalleryGrid({
  locale,
  limit,
  showFilters = true,
  priorityCount = 0,
}: {
  locale: Locale;
  limit?: number;
  showFilters?: boolean;
  /** How many leading photos are above the fold and should load eagerly. */
  priorityCount?: number;
}) {
  const dict = getDictionary(locale);
  const [filter, setFilter] = useState<Filter>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filtered = galleryItems.filter((i) => filter === "all" || i.category === filter);
  const items = limit ? filtered.slice(0, limit) : filtered;
  const open = openIndex !== null ? items[openIndex] : undefined;

  // A native modal <dialog> traps focus, makes the page inert, closes on Escape
  // and hands focus back to the photo that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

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
              type="button"
              aria-pressed={filter === f.id}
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
          <button
            key={item.src}
            type="button"
            onClick={() => setOpenIndex(i)}
            className={`group relative overflow-hidden rounded-2xl bg-charcoal-100 ${
              item.span === "tall" ? "row-span-2" : item.span === "wide" ? "col-span-2" : ""
            }`}
          >
            <Image
              src={item.src}
              alt={item.alt[locale]}
              fill
              priority={filter === "all" && i < priorityCount}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={open?.alt[locale]}
        onClose={() => setOpenIndex(null)}
        // Any click closes it: on the photo, the backdrop or the close button.
        onClick={() => setOpenIndex(null)}
        className="lightbox m-auto h-[85vh] max-h-none w-[min(64rem,calc(100vw-2rem))] max-w-none bg-transparent p-0"
      >
        {open && (
          <div className="relative h-full w-full">
            <Image
              src={open.src}
              alt={open.alt[locale]}
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              className="object-contain"
            />
          </div>
        )}
        <button
          type="button"
          autoFocus
          aria-label={dict.common.close}
          className="fixed top-5 right-5 rounded-full bg-charcoal-900/60 p-2 text-white hover:text-sand-300"
        >
          <X size={28} />
        </button>
      </dialog>
    </div>
  );
}
