import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";
import { site, isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import SectionHeading from "@/components/SectionHeading";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);
  return buildMetadata({
    locale: safe,
    page: "contact",
    title: dict.seo.contactTitle,
    description: dict.seo.contactDescription,
  });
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

  return (
    <>
      <section className="bg-sand-100 pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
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
              <h3
                className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.howToBookTitle}
              </h3>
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
              <h3
                className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.practicalTitle}
              </h3>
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
              <h3
                className="font-display text-[1.5rem] font-medium leading-tight"
                style={{ letterSpacing: "-0.02em" }}
              >
                {dict.contact.sideTitle}
              </h3>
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

            <div className="overflow-hidden rounded-3xl bg-white shadow-soft">
              <h3 className="px-6 pt-6 font-display text-[1.3rem] font-medium text-charcoal-900 leading-tight">
                {dict.contact.mapTitle}
              </h3>
              <div className="mt-4 aspect-[4/3] w-full">
                <iframe
                  title="Mapa Zawóz"
                  src={`https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=12&hl=${safe}&output=embed`}
                  loading="lazy"
                  className="h-full w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
