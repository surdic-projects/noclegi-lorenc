import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import { rooms } from "@/lib/data";

type Page = {
  path: string; // "" for home
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  images?: string[];
};

const pages: Page[] = [
  {
    path: "",
    changeFrequency: "weekly",
    priority: 1.0,
    images: [
      "/photos/house/DJI_0391.JPG",
      "/photos/house/DSC_9082.jpg",
      "/photos/house/DSC_9086.jpg",
    ],
  },
  {
    path: "accommodation",
    changeFrequency: "monthly",
    priority: 0.9,
    images: rooms.map((r) => r.image),
  },
  {
    path: "pricing",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "gallery",
    changeFrequency: "monthly",
    priority: 0.7,
    images: [
      "/photos/house/DJI_0357.JPG",
      "/photos/apartments/apartment-1/DSC_8913.jpg",
      "/photos/apartments/apartment-2/DSC_9040.jpg",
    ],
  },
  {
    path: "attractions",
    changeFrequency: "yearly",
    priority: 0.6,
  },
  {
    path: "contact",
    changeFrequency: "yearly",
    priority: 0.8,
  },
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const buildAbs = (p: string) => {
    const rel = asset(p);
    return `${site.url}${rel.startsWith("/") ? "" : "/"}${rel}`;
  };

  const localized = site.locales.flatMap((locale) =>
    pages.map((page) => {
      const suffix = page.path ? `/${page.path}` : "";
      return {
        url: `${site.url}/${locale}${suffix}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: {
          languages: Object.fromEntries(
            site.locales.map((l) => [l, `${site.url}/${l}${suffix}`])
          ),
        },
        ...(page.images && page.images.length
          ? { images: page.images.map(buildAbs) }
          : {}),
      };
    })
  );

  const lody: MetadataRoute.Sitemap[number] = {
    url: `${site.url}/lody`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  };

  return [...localized, lody];
}
