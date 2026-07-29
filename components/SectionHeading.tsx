"use client";

import { motion } from "framer-motion";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-forest-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest-700">
          {eyebrow}
        </span>
      )}
      <h2
        className="mt-4 font-display text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-medium text-charcoal-900 leading-[1.08]"
        style={{ letterSpacing: "-0.025em" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[15.5px] sm:text-[16.5px] text-charcoal-600 leading-[1.65]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
