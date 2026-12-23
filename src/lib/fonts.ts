import { Fraunces, Inter } from "next/font/google";

// Self-hosted at build time by next/font: visitors never contact Google, and
// there is no extra stylesheet from another server before the first paint.
// `subsets` only decides what is preloaded: the latin-ext faces (ą ę ł ś ż ź ć ń ó,
// ä ö ü ß) stay in the CSS and load through unicode-range when a page uses them.
// Preloading all four files (~260 KB) competed with the hero photo on slow connections.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

export const fontVariables = `${inter.variable} ${fraunces.variable}`;
