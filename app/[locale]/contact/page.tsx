import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { site, isLocale, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";
import SectionHeading from "@/components/SectionHeading";
import BookingForm from "@/components/BookingForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safe: Locale = isLocale(locale) ? locale : "pl";
  const dict = getDictionary(safe);
  return { title: dict.contact.title, description: dict.contact.lead };
}

export default async function ContactPage({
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
            eyebrow={dict.nav.contact}
            title={dict.contact.title}
            subtitle={dict.contact.lead}
          />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <BookingForm locale={safe} />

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
                    <p className="font-medium text-white">
                      {site.address.street}
                      <br />
                      {site.address.postal} {site.address.city}
                      <br />
                      {site.address.region}, {site.address.country}
                    </p>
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
