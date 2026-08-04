"use client";

import { motion } from "framer-motion";
import { MapPin, Users, UtensilsCrossed, TreePine } from "lucide-react";
import type { Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

const icons = [MapPin, Users, UtensilsCrossed, TreePine];

export default function WhyUs({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {dict.home.reasons.map((r, i) => {
        const Icon = icons[i];
        return (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="rounded-3xl bg-white p-7 shadow-soft transition-all hover:shadow-card hover:-translate-y-1"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
              <Icon size={22} />
            </div>
            <h3 className="mt-5 font-display text-[1.3rem] font-medium text-charcoal-900 leading-tight">
              {r.title}
            </h3>
            <p className="mt-2 text-[14px] leading-[1.65] text-charcoal-600">
              {r.body}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
