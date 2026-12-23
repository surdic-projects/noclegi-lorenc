import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Navigation } from "lucide-react";
import { site, isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { pageGraph } from "@/lib/json-ld";
import { asset } from "@/lib/asset";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  return buildMetadata({ locale: safe, page: "contact" });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);

  const quickContact = [
    {
      icon: Phone,
      label: dict.contact.phoneLine,
      value: site.phone,
      href: `tel:${site.phoneRaw}`,
    },
    {
      icon: MessageCircle,
      label: dict.contact.whatsappLine,
      value: site.whatsapp,
      href: `https://wa.me/${site.whatsappRaw}`,
      external: true,
    },
    {
      icon: Mail,
      label: dict.contact.emailLine,
      value: site.email,
      href: `mailto:${site.email}`,
    },
  ];

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

  return (
    <>
      <JsonLd graph={pageGraph(safe, "contact")} />
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            as="h1"
            eyebrow={dict.nav.contact}
            title={dict.contact.title}
            subtitle={dict.contact.lead}
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-soft">
              <h2
                className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.howToBookTitle}
              </h2>
              <ol className="mt-6 space-y-5">
                {dict.contact.howToBookSteps.map((step) => (
                  <li key={step.title} className="flex items-start gap-4">
                    <ArrowRight
                      size={18}
                      className="mt-1 shrink-0 text-forest-700"
                    />
                    <div>
                      <div className="font-semibold text-charcoal-900">
                        {step.title}
                      </div>
                      <p className="mt-1 text-[14.5px] leading-[1.65] text-charcoal-600">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {quickContact.map(({ icon: Icon, label, value, href, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener" : undefined}
                    className="flex flex-col items-start gap-2 rounded-2xl border border-forest-100 bg-forest-50/40 p-4 transition-all hover:border-forest-300 hover:bg-forest-50"
                  >
                    <Icon size={20} className="text-forest-700" />
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-forest-700">
                        {label}
                      </div>
                      <div className="mt-1 text-[14px] font-semibold text-charcoal-900">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-soft">
              <h2
                className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.practicalTitle}
              </h2>
              <dl className="mt-6 divide-y divide-charcoal-100">
                {dict.contact.practicalItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3 text-[14.5px]"
                  >
                    <dt className="text-charcoal-500">{item.label}</dt>
                    <dd className="text-right font-medium text-charcoal-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl bg-forest-900 p-8 text-white shadow-soft">
              <h2
                className="font-display text-[1.5rem] font-medium leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.sideTitle}
              </h2>
              <ul className="mt-6 space-y-5 text-forest-50/90">
                <li className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 text-sand-300" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-sand-300">
                      {dict.contact.phoneLine}
                    </div>
                    <a
                      href={`tel:${site.phoneRaw}`}
                      className="text-lg font-semibold text-white hover:text-sand-200"
                    >
                      {site.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle size={18} className="mt-0.5 text-sand-300" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-sand-300">
                      {dict.contact.whatsappLine}
                    </div>
                    <a
                      href={`https://wa.me/${site.whatsappRaw}`}
                      target="_blank"
                      rel="noopener"
                      className="text-lg font-semibold text-white hover:text-sand-200"
                    >
                      {site.whatsapp}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 text-sand-300" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-sand-300">
                      {dict.contact.emailLine}
                    </div>
                    <a
                      href={`mailto:${site.email}`}
                      className="font-medium text-white hover:text-sand-200"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 text-sand-300" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-sand-300">
                      {dict.contact.addressLine}
                    </div>
                    <a
                      href={site.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-sand-200"
                    >
                      {site.address.street}
                      <br />
                      {site.address.postal} {site.address.city}
                      <br />
                      {site.address.region}, {site.address.country}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* A plain link instead of an embedded Google map: nothing loads from Google until the guest asks for it. */}
            <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-[4/3] overflow-hidden"
              >
                <Image
                  src={asset("/photos/house/DJI_0368.JPG")}
                  alt={`${site.shortName}, ${site.address.street}, ${site.address.city}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[13px] font-semibold text-forest-800 shadow-soft">
                  <MapPin size={15} />
                  {dict.contact.openMap}
                </span>
              </a>
              <div className="p-6">
                <h2 className="font-display text-[1.3rem] font-medium text-charcoal-900 leading-tight">
                  {dict.contact.mapTitle}
                </h2>
                <p className="mt-2 text-[14.5px] text-charcoal-600">
                  {site.address.street}, {site.address.postal} {site.address.city}, {site.address.region}
                </p>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-forest-800"
                >
                  <Navigation size={15} />
                  {dict.contact.directions}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
