import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";

// Pass-through root layout. <html> is rendered by [locale]/layout.tsx (so each
// language is served with its own lang attribute in the static HTML), by
// (standalone)/layout.tsx for "/" and "/lody/", and by not-found.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.shortName,
  title: {
    default: `${site.shortName} · Zawóz nad Soliną, Bieszczady`,
    template: `%s · ${site.shortName}`,
  },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "travel",
  formatDetection: {
    email: true,
    telephone: true,
    address: true,
  },
  referrer: "strict-origin-when-cross-origin",
};

export const viewport: Viewport = {
  themeColor: "#f6f2ec",
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
