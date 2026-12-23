import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { rooms } from "@/lib/data";
import { PAGES, pageUrl, photoUrl, type PageKey } from "@/lib/seo";

export const dynamic = "force-static";

// Photos per page for the image sitemap: the WebP variants the pages actually show.
const pageImages: Partial<Record<PageKey, string[]>> = {
  home: ["/photos/house/DJI_0391.JPG", "/photos/house/DSC_9082.jpg", "/photos/house/DSC_9086.jpg"],
  accommodation: rooms.map((r) => r.image),
  gallery: [
    "/photos/house/DJI_0357.JPG",
    "/photos/apartments/apartment-1/DSC_8913.jpg",
    "/photos/apartments/apartment-2/DSC_9040.jpg",
  ],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const localized = site.locales.flatMap((locale) =>
    PAGES.map((page) => {
      const images = pageImages[page.key];
      return {
        url: pageUrl(locale, page.key),
        lastModified: page.updated,
        priority: page.priority,
        alternates: {
          languages: Object.fromEntries(site.locales.map((l) => [l, pageUrl(l, page.key)])),
        },
        ...(images ? { images: images.map(photoUrl) } : {}),
      };
    }),
  );

  return [...localized, { url: `${site.url}/lody/`, lastModified: "2026-12-22", priority: 0.6 }];
}
