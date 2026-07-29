"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";

export default function CtaBand({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden rounded-4xl bg-forest-900 p-10 sm:p-14 text-white"
    >
      <div className="absolute inset-0 opacity-25 mix-blend-screen"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(177,136,81,0.7), transparent 50%), radial-gradient(circle at 10% 90%, rgba(80,140,160,0.6), transparent 45%)",
        }}
      />
      <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <h2
            className="font-display text-[2rem] sm:text-[2.5rem] font-medium leading-[1.08]"
            style={{ letterSpacing: "-0.025em" }}
          >
            {dict.home.ctaTitle}
          </h2>
          <p className="mt-4 text-[15.5px] text-forest-100/85 leading-[1.65] max-w-xl">
            {dict.home.ctaSubtitle}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 lg:items-stretch">
          <Link
            href={localePath(locale, "contact")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sand-500 px-6 py-3.5 font-semibold text-white shadow-card transition-all hover:bg-sand-600"
          >
            {dict.common.sendInquiry}
            <ArrowRight size={16} />
          </Link>
          <a
            href={`tel:${site.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
          >
            <Phone size={16} />
            {site.phone}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
