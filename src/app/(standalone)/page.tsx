import type { Metadata } from "next";
import { site } from "@/lib/site";
import { localePath } from "@/lib/i18n";
import { basePath } from "@/lib/asset";

// GitHub Pages has no server, so `/` can't send an HTTP 3xx to `/pl/`.
// A 0-delay meta refresh is the W3C-standard way to redirect from static
// HTML; Google treats it like a permanent redirect. The canonical and the
// visible link cover clients that ignore the refresh.
const target = `${basePath}${localePath(site.defaultLocale)}`;

export const metadata: Metadata = {
  title: { absolute: site.name },
  alternates: { canonical: localePath(site.defaultLocale) },
};

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <p className="p-8">
        <a href={target} className="underline">
          {site.name}
        </a>
      </p>
    </>
  );
}
