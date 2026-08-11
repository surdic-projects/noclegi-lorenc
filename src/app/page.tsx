import { site } from "@/lib/site";

// GitHub Pages has no server, so `/` can't send an HTTP 3xx to `/pl/`.
// A 0-delay meta refresh is the W3C-standard way to redirect from static
// HTML — the browser follows it before painting, so there's no flash.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const target = `${basePath}/${site.defaultLocale}/`;

export default function RootPage() {
  return <meta httpEquiv="refresh" content={`0; url=${target}`} />;
}
