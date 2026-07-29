import type { Metadata } from "next";
import { Check } from "lucide-react";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { pricingTiers, seasonalPricing } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import PricingCard from "@/components/PricingCard";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);
  return { title: dict.pricing.title, description: dict.pricing.lead };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  return (
    <>
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.nav.pricing}
            title={dict.pricing.title}
            subtitle={dict.pricing.lead}
          />
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-3">
            {pricingTiers.map((t, i) => (
              <PricingCard key={t.id} tier={t} locale={safe} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-100 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={dict.pricing.seasonsTitle}
            align="left"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {seasonalPricing.map((s) => (
              <div
                key={s.label[safe]}
                className="rounded-3xl bg-white p-7 shadow-soft"
              >
                <h3 className="font-display text-[1.3rem] font-medium text-charcoal-900 leading-tight">
                  {s.label[safe]}
                </h3>
                <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-forest-700">
                  {s.range[safe]}
                </p>
                <p className="mt-4 text-[14px] leading-[1.65] text-charcoal-600">
                  {s.note[safe]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl bg-sand-100 p-8 sm:p-10">
            <h3
              className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              {dict.pricing.perksTitle}
            </h3>
            <ul className="mt-6 space-y-3">
              {dict.pricing.perks.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-2.5 text-[14.5px] text-charcoal-700 leading-[1.55]"
                >
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-forest-700"
                  />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-forest-800 p-8 sm:p-10 text-white">
            <h3
              className="font-display text-[1.65rem] font-medium leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              {dict.pricing.familyTitle}
            </h3>
            <p className="mt-4 text-[14.5px] text-forest-50/85 leading-[1.65]">
              {dict.pricing.familyBody}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CtaBand locale={safe} />
        </div>
      </section>
    </>
  );
}
