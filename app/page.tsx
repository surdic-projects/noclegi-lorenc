"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { site } from "@/lib/site";

// Client-side redirect so this works both under the standalone server
// runtime AND under the static export used for GitHub Pages hosting
// (where `redirect()` from next/navigation needs a running server).
// Using the Next router + <Link> so basePath is applied automatically.
export default function RootPage() {
  const router = useRouter();
  const target = `/${site.defaultLocale}`;
  useEffect(() => {
    router.replace(target);
  }, [router, target]);

  return (
    <p style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <Link href={target}>Kontynuuj →</Link>
    </p>
  );
}
