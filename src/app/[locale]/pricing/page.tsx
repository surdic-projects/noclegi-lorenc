import type { Metadata } from "next";
import { Check } from "lucide-react";
import { isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/json-ld";
import JsonLd from "@/components/JsonLd";
import { pricingTiers } from "@/lib/data";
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
  return buildMetadata({ locale: safe, page: "pricing" });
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
      <JsonLd graph={pageGraph(safe, "pricing")} />
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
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
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-soft">
            <h2
              className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
              style={{ letterSpacing: "-0.02em" }}
            >
              {dict.pricing.perksTitle}
            </h2>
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
