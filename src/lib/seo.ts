import type { Metadata } from "next";
import { site, type Locale } from "./site";
import { getDictionary, localePath } from "./i18n";
import { asset } from "./asset";

export type PageKey =
  | "home"
  | "accommodation"
  | "gallery"
  | "attractions"
  | "pricing"
  | "contact";

const pageToPath: Record<PageKey, string> = {
  home: "",
  accommodation: "accommodation",
  gallery: "gallery",
  attractions: "attractions",
  pricing: "pricing",
  contact: "contact",
};

const ogLocaleMap: Record<Locale, string> = {
  pl: "pl_PL",
  en: "en_US",
  de: "de_DE",
};

function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const withPrefix = asset(path);
  return `${site.url}${withPrefix.startsWith("/") ? "" : "/"}${withPrefix}`;
}

export type SeoImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

const defaultImage: SeoImage = {
  src: "/photos/house/DJI_0391.JPG",
  alt: "Noclegi Lorenc — dom w Zawozie nad Jeziorem Solińskim",
  width: 1600,
  height: 1067,
};

export function buildMetadata({
  locale,
  page,
  title,
  description,
  image = defaultImage,
  keywords,
  robots,
}: {
  locale: Locale;
  page: PageKey;
  title: string;
  description: string;
  image?: SeoImage;
  keywords?: string[];
  robots?: Metadata["robots"];
}): Metadata {
  const dict = getDictionary(locale);
  const relPath = pageToPath[page];
  const canonical = `${site.url}${localePath(locale, relPath)}`;
  const languages: Record<string, string> = Object.fromEntries(
    site.locales.map((l) => [l, `${site.url}${localePath(l, relPath)}`])
  );
  languages["x-default"] = `${site.url}${localePath(site.defaultLocale, relPath)}`;

  const kw: string[] = keywords ?? [...dict.seo.keywords];
  const alternateLocales = site.locales
    .filter((l) => l !== locale)
    .map((l) => ogLocaleMap[l]);

  const imageUrl = absoluteUrl(image.src);

  return {
    title: { absolute: title },
    description,
    keywords: kw,
    alternates: {
      canonical,
      languages,
    },
    robots: robots ?? {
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
          width: image.width ?? 1200,
          height: image.height ?? 630,
          alt: image.alt,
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
