"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import { asset } from "@/lib/asset";

type Props = { locale: Locale };

export default function Hero({ locale }: Props) {
  const dict = getDictionary(locale);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-charcoal-900">
      <Image
        src={asset("/photos/house/DJI_0391.JPG")}
        alt="Noclegi Lorenc — dom w Zawozie nad Jeziorem Solińskim z lotu ptaka"
        title="Noclegi Lorenc — Zawóz nad Jeziorem Solińskim"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Layer 1 — a very subtle darken + desaturate over the whole image so it stops competing with the copy. */}
      <div className="absolute inset-0 bg-charcoal-900/25" />

      {/* Layer 2 — a top gradient so the nav stays legible when transparent. */}
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,12,8,0.55) 0%, rgba(15,12,8,0) 100%)",
        }}
      />

      {/* Layer 3 — the readability plate. The bottom ~55% of the hero is genuinely dark
          so the text can be pure white on a solid backdrop, no shadow tricks needed. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(12,9,6,0.94) 0%, rgba(12,9,6,0.9) 30%, rgba(12,9,6,0.55) 60%, rgba(12,9,6,0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.22em] text-white/95 backdrop-blur ring-1 ring-white/15">
            {dict.home.heroEyebrow}
          </span>

          <h1
            className="mt-6 font-display text-[2.5rem] sm:text-[3.75rem] lg:text-[4.75rem] font-medium leading-[1.02] text-white"
            style={{ letterSpacing: "-0.03em" }}
          >
            {dict.home.heroTitle}
          </h1>

          <p className="mt-6 max-w-xl text-[16px] sm:text-[17.5px] leading-[1.65] text-white/90">
            {dict.home.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              href={localePath(locale, "contact")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sand-500 px-7 py-3.5 text-[14.5px] font-semibold tracking-[0.005em] text-white shadow-card transition-all hover:bg-sand-600 hover:shadow-soft hover:-translate-y-0.5"
            >
              {dict.common.bookNow}
              <ArrowRight size={17} />
            </Link>
            <Link
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/95 px-7 py-3.5 text-[14.5px] font-semibold tracking-[0.005em] text-forest-900 shadow-soft transition-all hover:bg-white hover:-translate-y-0.5"
            >
              <Phone size={16} />
              {dict.common.callUs}
            </Link>
          </div>

          <div className="mt-10 hidden sm:flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] tracking-wide text-white/85">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sand-300" />
              4 pokoje · 2 apartamenty
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sand-300" />
              5 min do jeziora
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-sand-300" />
              Bieszczady
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
