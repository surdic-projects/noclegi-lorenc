import type { Metadata } from "next";
import { site } from "@/lib/site";

const title = "Lody tajskie Zawóz — Thai rolled ice cream nad Soliną";
const description =
  "Świeżo skręcane lody tajskie i kawa w sercu Bieszczadów. Zawóz 78, czynne codziennie 11:00–19:00. Ocena 5,0 w Google z ponad 200 opinii.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  alternates: { canonical: `${site.url}/lody/` },
  openGraph: {
    type: "website",
    title,
    description,
    url: `${site.url}/lody/`,
    locale: "pl_PL",
    alternateLocale: ["en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function LodyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
