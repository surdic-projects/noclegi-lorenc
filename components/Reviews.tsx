"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { reviews } from "@/lib/data";
import type { Locale } from "@/lib/site";

const flag: Record<"pl" | "de" | "en", string> = {
  pl: "🇵🇱",
  de: "🇩🇪",
  en: "🇬🇧",
};

export default function Reviews({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {reviews.map((r, i) => (
        <motion.figure
          key={r.author}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="flex h-full flex-col rounded-3xl bg-white p-7 shadow-soft"
        >
          <div className="flex gap-0.5 text-sand-500">
            {Array.from({ length: r.rating }).map((_, j) => (
              <Star key={j} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <blockquote
            className="mt-4 font-display text-[18px] text-charcoal-800 leading-[1.55]"
            style={{ letterSpacing: "-0.005em" }}
          >
            “{r.text[locale]}”
          </blockquote>
          <figcaption className="mt-auto pt-5 flex items-center gap-2 text-[13.5px] font-semibold text-charcoal-900">
            <span>{flag[r.country]}</span> {r.author}
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}
