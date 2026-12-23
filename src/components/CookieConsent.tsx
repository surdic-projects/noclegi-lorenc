"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

const STORAGE_KEY = "noclegi-lorenc.cookie-consent";
export const OPEN_EVENT = "cookieconsent:open";
type Choice = "accepted" | "rejected";

export default function CookieConsent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  // Server-rendered so it paints with the page instead of becoming a late LCP
  // element. For visitors who already chose, the inline script below hides it
  // before the first paint; the effect then removes it.
  const [choice, setChoice] = useState<Choice | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setChoice(stored);
    }
    setHydrated(true);

    const reopen = () => setChoice(null);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  function accept() {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setChoice("accepted");
  }

  function reject() {
    window.localStorage.setItem(STORAGE_KEY, "rejected");
    setChoice("rejected");
  }

  // GA is only mounted when the visitor has explicitly accepted — nothing is
  // ever requested from Google beforehand.
  const analytics =
    choice === "accepted" && gaId ? <GoogleAnalytics gaId={gaId} /> : null;

  if (choice) return analytics;

  return (
    <>
      {analytics}
      <div
        id="cookie-consent"
        // The inline script may set `hidden` before hydration.
        suppressHydrationWarning
        role="dialog"
        aria-modal="false"
        aria-labelledby="cookie-consent-title"
        className="fixed inset-x-3 bottom-3 z-50 sm:inset-auto sm:bottom-5 sm:left-5 sm:right-5 sm:mx-auto sm:max-w-2xl"
      >
        <div className="relative rounded-2xl bg-forest-900 p-5 pr-11 text-forest-50 shadow-card sm:p-6 sm:pr-12">
          <button
            type="button"
            onClick={reject}
            aria-label={dict.cookies.reject}
            className="absolute top-3 right-3 rounded-full p-1 text-forest-50/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={18} />
          </button>
          <h2
            id="cookie-consent-title"
            className="font-display text-[1.1rem] font-medium text-white leading-tight"
            style={{ letterSpacing: "-0.01em" }}
          >
            {dict.cookies.title}
          </h2>
          <p className="mt-2 text-[13.5px] leading-[1.55] text-forest-50/85">
            {dict.cookies.body}
          </p>
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={reject}
              className="rounded-full border border-white/25 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              {dict.cookies.reject}
            </button>
            <button
              type="button"
              onClick={accept}
              className="rounded-full bg-sand-500 px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-sand-600"
            >
              {dict.cookies.accept}
            </button>
          </div>
        </div>
      </div>
      {/* Without JavaScript no analytics can load, so there is nothing to consent to. */}
      <noscript>
        <style>{"#cookie-consent{display:none}"}</style>
      </noscript>
      {/* Only in the server HTML: once hydrated, reopening via "Cookie settings" must show the banner. */}
      {!hydrated && (
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem(${JSON.stringify(STORAGE_KEY)}))document.getElementById("cookie-consent").hidden=true}catch(e){}`,
          }}
        />
      )}
    </>
  );
}
