import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.shortName,
  title: {
    default: "Noclegi Lorenc — Zawóz nad Soliną, Bieszczady",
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
  referrer: "origin-when-cross-origin",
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#1f2a1f" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang={site.defaultLocale} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
