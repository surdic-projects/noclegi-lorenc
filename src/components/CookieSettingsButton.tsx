"use client";

import { OPEN_EVENT } from "./CookieConsent";

export default function CookieSettingsButton({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_EVENT))}
      className={className}
    >
      {label}
    </button>
  );
}
