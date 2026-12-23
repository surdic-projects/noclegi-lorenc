import type { Metadata } from "next";
import { site, type Locale } from "./site";
import { getDictionary, localePath } from "./i18n";
import { rooms } from "./data";
import { asset } from "./asset";
import { imageVariant, ogImage } from "./images";

export type PageKey =
  | "home"
  | "accommodation"
  | "gallery"
  | "attractions"
  | "pricing"
  | "contact";

type PageEntry = {
  key: PageKey;
  path: string;
  priority: number;
  /** When the page's content last changed (feeds the sitemap's lastmod). */
  updated: string;
  /** The page's photo: link previews (og:image) and its structured data. */
  image: string;
};

// The one list of localized pages: metadata, sitemap, breadcrumbs and llms.txt read it.
export const PAGES: readonly PageEntry[] = [
  { key: "home", path: "", priority: 1, updated: "2026-12-22", image: "/photos/house/DJI_0391.JPG" },
  { key: "accommodation", path: "accommodation", priority: 0.9, updated: "2026-12-22", image: rooms[0].image },
  { key: "pricing", path: "pricing", priority: 0.9, updated: "2026-12-22", image: "/photos/house/DJI_0391.JPG" },
  { key: "contact", path: "contact", priority: 0.8, updated: "2026-12-22", image: "/photos/house/DJI_0368.JPG" },
  { key: "gallery", path: "gallery", priority: 0.7, updated: "2026-12-22", image: "/photos/house/DJI_0357.JPG" },
  { key: "attractions", path: "attractions", priority: 0.6, updated: "2026-12-22", image: "/photos/house/DJI_0357.JPG" },
];

export function pageEntry(page: PageKey): PageEntry {
  return PAGES.find((p) => p.key === page)!;
}

const ogLocaleMap: Record<Locale, string> = {
  pl: "pl_PL",
  en: "en_US",
  de: "de_DE",
};

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const withPrefix = asset(path);
  return `${site.url}${withPrefix.startsWith("/") ? "" : "/"}${withPrefix}`;
}

/** Absolute URL of a photo's largest WebP variant, for the sitemap and structured data. */
export function photoUrl(src: string): string {
  return absoluteUrl(imageVariant(src, 1920));
}

export function pageUrl(locale: Locale, page: PageKey): string {
  return `${site.url}${localePath(locale, pageEntry(page).path)}`;
}

export const lowestPrice = Math.min(...rooms.map((r) => r.priceFrom));
export const lowestApartmentPrice = Math.min(
  ...rooms.filter((r) => r.type === "apartment").map((r) => r.priceFrom),
);

/** Fills {price}, {aptPrice} and {phone} in SEO copy from the data, so prices never drift. */
export function fillFacts(text: string): string {
  return text
    .replaceAll("{price}", String(lowestPrice))
    .replaceAll("{aptPrice}", String(lowestApartmentPrice))
    .replaceAll("{phone}", site.phone);
}

/**
 * The page's title and description, as in its <head>. The home page leads with
 * the business name (`Name – trade and place`); every other page leads with the
 * query it answers and ends with the name.
 */
export function pageSeo(locale: Locale, page: PageKey): { title: string; description: string } {
  const seo = getDictionary(locale).seo;
  const query = fillFacts(seo[`${page}Title`]);
  return {
    title: page === "home" ? `${site.shortName} – ${query}` : `${query} · ${site.shortName}`,
    description: fillFacts(seo[`${page}Description`]),
  };
}

export function buildMetadata({ locale, page }: { locale: Locale; page: PageKey }): Metadata {
  const dict = getDictionary(locale);
  const { title, description } = pageSeo(locale, page);
  const canonical = pageUrl(locale, page);
  const languages: Record<string, string> = Object.fromEntries(
    site.locales.map((l) => [l, pageUrl(l, page)]),
  );
  languages["x-default"] = pageUrl(site.defaultLocale, page);

  const alternateLocales = site.locales
    .filter((l) => l !== locale)
    .map((l) => ogLocaleMap[l]);

  // A small 1200×630 JPEG: WhatsApp and Facebook skip previews for multi-MB images.
  const og = ogImage(pageEntry(page).image);
  const imageUrl = absoluteUrl(og.url);

  return {
    title: { absolute: title },
    description,
    keywords: [...dict.seo.keywords],
    alternates: {
      canonical,
      languages,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: site.shortName,
      type: "website",
      locale: ogLocaleMap[locale],
      alternateLocale: alternateLocales,
      images: [
        {
          url: imageUrl,
          width: og.width,
          height: og.height,
          alt: title,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
