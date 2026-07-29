export const site = {
  name: "Noclegi Jola i Adam Lorenc",
  shortName: "Noclegi Lorenc",
  domain: "noclegi-lorenc.pl",
  url: "https://noclegi-lorenc.pl",
  email: "kontakt@noclegi-lorenc.pl",
  phone: "+48 XXX XXX XXX",
  phoneRaw: "+48000000000",
  whatsapp: "+48 XXX XXX XXX",
  whatsappRaw: "48000000000",
  address: {
    street: "Zawóz 78",
    postal: "38-610",
    city: "Zawóz",
    region: "Podkarpackie",
    country: "Poland",
    countryCode: "PL",
  },
  geo: {
    lat: 49.3877,
    lng: 22.4554,
  },
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
  },
  defaultLocale: "pl" as const,
  locales: ["pl", "en", "de"] as const,
};

export type Locale = (typeof site.locales)[number];

export function isLocale(value: string): value is Locale {
  return (site.locales as readonly string[]).includes(value);
}
