"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import type { Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

const STORAGE_KEY = "noclegi-lorenc.cookie-consent";
type Choice = "accepted" | "rejected";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __gaLoaded?: boolean;
  }
}

function loadGoogleAnalytics(gaId: string) {
  if (typeof window === "undefined") return;
  if (window.__gaLoaded) return;
  window.__gaLoaded = true;

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("config", gaId, {
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

export default function CookieConsent({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  const [choice, setChoice] = useState<Choice | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setChoice(stored);
      if (stored === "accepted" && gaId) loadGoogleAnalytics(gaId);
    }
    setReady(true);
  }, [gaId]);

  function accept() {
    window.localStorage.setItem(STORAGE_KEY, "accepted");
    setChoice("accepted");
    if (gaId) loadGoogleAnalytics(gaId);
  }

  function reject() {
    window.localStorage.setItem(STORAGE_KEY, "rejected");
    setChoice("rejected");
  }

  function reopen() {
    setChoice(null);
  }

  if (!ready) return null;

  if (choice) {
    return (
      <button
        type="button"
        onClick={reopen}
        aria-label={dict.cookies.settingsAria}
        title={dict.cookies.settingsAria}
        className="fixed bottom-4 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-forest-900/90 text-white shadow-soft transition-colors hover:bg-forest-900"
      >
        <span aria-hidden="true" className="text-lg leading-none">
          🍪
        </span>
      </button>
    );
  }

  return (
    <div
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
  );
}
