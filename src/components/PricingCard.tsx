import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import type { Tier } from "@/lib/data";
import type { Locale } from "@/lib/site";
import { getDictionary, localePath } from "@/lib/i18n";
import Reveal from "./Reveal";

const tierAnchors: Record<string, string> = {
  room: "pokoj-1",
  "apartment-small": "apartament-1",
  "apartment-large": "apartament-2",
};

export default function PricingCard({
  tier,
  locale,
  index = 0,
}: {
  tier: Tier;
  locale: Locale;
  index?: number;
}) {
  const dict = getDictionary(locale);
  const anchor = tierAnchors[tier.id];
  const detailHref =
    localePath(locale, "accommodation") + (anchor ? `#${anchor}` : "");
  return (
    <Reveal delay={index * 80} className="h-full">
      <div
        className={`group relative flex h-full flex-col rounded-3xl p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card ${
          tier.highlight
            ? "bg-forest-900 text-white ring-2 ring-sand-400"
            : "bg-white text-charcoal-900"
        }`}
      >
        <Link
          href={detailHref}
          aria-label={tier.name[locale]}
          className="absolute inset-0 z-10 rounded-3xl"
        />
        {tier.highlight && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-sand-700 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-soft">
            Bestseller
          </span>
        )}
        <h2 className="font-display text-[1.65rem] font-medium leading-tight">
          {tier.name[locale]}
        </h2>
        <p
          className={`mt-3 text-[14px] leading-[1.65] ${
            tier.highlight ? "text-forest-100/80" : "text-charcoal-600"
          }`}
        >
          {tier.description[locale]}
        </p>

        <div className="mt-6 flex items-baseline gap-2">
          {tier.priceFrom > 0 ? (
            <>
              <span
                className={`text-[11px] uppercase tracking-[0.18em] ${
                  tier.highlight ? "text-sand-300" : "text-forest-700"
                }`}
              >
                {dict.common.from}
              </span>
              <span className="font-display text-[2.75rem] font-medium leading-none">
                {tier.priceFrom}
              </span>
              <span
                className={`text-[13px] ${
                  tier.highlight ? "text-forest-100/80" : "text-charcoal-500"
                }`}
              >
                {tier.unit[locale]}
              </span>
            </>
          ) : (
            <span className="font-display text-[2rem] font-medium leading-tight">
              {tier.unit[locale]}
            </span>
          )}
        </div>

        <ul className="mt-7 space-y-3">
          {tier.features.map((f, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[14px] leading-[1.55]">
              <Check
                size={16}
                className={`mt-0.5 shrink-0 ${
                  tier.highlight ? "text-sand-300" : "text-forest-600"
                }`}
              />
              <span
                className={
                  tier.highlight ? "text-forest-50/90" : "text-charcoal-700"
                }
              >
                {f[locale]}
              </span>
            </li>
          ))}
        </ul>

        <Link
          href={localePath(locale, "contact")}
          className={`relative z-20 mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
            tier.highlight
              ? "bg-sand-700 text-white hover:bg-sand-800"
              : "bg-forest-700 text-white hover:bg-forest-800"
          }`}
        >
          {dict.common.sendInquiry}
          <ArrowRight size={15} />
        </Link>
      </div>
    </Reveal>
  );
}
