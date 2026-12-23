export const site = {
  name: "Noclegi Jolanta i Adam Lorenc",
  shortName: "Noclegi Lorenc",
  domain: "zawoznoclegi.net",
  url: "https://zawoznoclegi.net",
  email: "noclegilorenc@gmail.com",
  phone: "+48 725 858 922",
  phoneRaw: "+48725858922",
  whatsapp: "+48 725 858 922",
  whatsappRaw: "48725858922",
  address: {
    street: "Zawóz 78",
    postal: "38-610",
    city: "Zawóz",
    region: "Podkarpackie",
    country: "Poland",
    countryCode: "PL",
  },
  geo: {
    lat: 49.333969,
    lng: 22.441156,
  },
  googleMapsUrl: "https://maps.app.goo.gl/njYfm73cijppzQhv8",
  // Guest rating as the owners reported it (last updated 2026-09-13). Shown on
  // the home page and in the JSON-LD; update both numbers together.
  rating: { value: 4.9, count: 87 },
  defaultLocale: "pl" as const,
  locales: ["pl", "en", "de"] as const,
};

export type Locale = (typeof site.locales)[number];

export function isLocale(value: string): value is Locale {
  return (site.locales as readonly string[]).includes(value);
}
