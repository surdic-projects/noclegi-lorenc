import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = ["", "accommodation", "gallery", "attractions", "pricing", "contact"];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return site.locales.flatMap((locale) =>
    routes.map((path) => ({
      url: `${site.url}/${locale}${path ? `/${path}` : ""}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          site.locales.map((l) => [
            l,
            `${site.url}/${l}${path ? `/${path}` : ""}`,
          ])
        ),
      },
    }))
  );
}
