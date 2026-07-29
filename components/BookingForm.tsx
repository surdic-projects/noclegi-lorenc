"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { site, type Locale } from "@/lib/site";
import { getDictionary } from "@/lib/i18n";

export default function BookingForm({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.currentTarget);

    // Fallback: build a mailto: link so an inquiry always reaches the hosts,
    // even without a backend wired up yet.
    const body = [
      `${dict.contact.nameLabel}: ${data.get("name")}`,
      `${dict.contact.emailLabel}: ${data.get("email")}`,
      `${dict.contact.phoneLabel}: ${data.get("phone")}`,
      `${dict.contact.arrivalLabel}: ${data.get("arrival")}`,
      `${dict.contact.departureLabel}: ${data.get("departure")}`,
      `${dict.contact.guestsLabel}: ${data.get("guests")}`,
      "",
      `${dict.contact.messageLabel}:`,
      `${data.get("message") ?? ""}`,
    ].join("\n");

    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      `${dict.contact.formTitle} — ${data.get("name") ?? ""}`
    )}&body=${encodeURIComponent(body)}`;

    if (typeof window !== "undefined") {
      window.location.href = href;
    }
    setTimeout(() => setStatus("success"), 500);
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-forest-50 p-10 text-center">
        <CheckCircle2 size={48} className="mx-auto text-forest-700" />
        <h3 className="mt-4 font-display text-2xl font-semibold text-charcoal-900">
          {dict.contact.success}
        </h3>
        <p className="mt-3 text-charcoal-600">
          {site.email} · {site.phone}
        </p>
      </div>
    );
  }

  const labelCls = "block text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-500";
  const inputCls =
    "mt-1.5 block w-full rounded-xl border border-charcoal-200 bg-white px-4 py-3 text-[14.5px] text-charcoal-900 placeholder:text-charcoal-400 focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-200";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5 rounded-3xl bg-white p-6 sm:p-8 shadow-soft"
    >
      <h3
        className="font-display text-[1.65rem] font-medium text-charcoal-900 leading-tight"
        style={{ letterSpacing: "-0.02em" }}
      >
        {dict.contact.formTitle}
      </h3>

      <div>
        <label htmlFor="name" className={labelCls}>
          {dict.contact.nameLabel}
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder={dict.contact.namePlaceholder}
          className={inputCls}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelCls}>
            {dict.contact.emailLabel}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            {dict.contact.phoneLabel}
          </label>
          <input id="phone" name="phone" type="tel" className={inputCls} />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="arrival" className={labelCls}>
            {dict.contact.arrivalLabel}
          </label>
          <input
            id="arrival"
            name="arrival"
            type="date"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="departure" className={labelCls}>
            {dict.contact.departureLabel}
          </label>
          <input
            id="departure"
            name="departure"
            type="date"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="guests" className={labelCls}>
            {dict.contact.guestsLabel}
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={12}
            defaultValue={2}
            required
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelCls}>
          {dict.contact.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder={dict.contact.messagePlaceholder}
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-[14.5px] font-semibold tracking-[0.005em] text-white shadow-soft transition-all hover:bg-forest-900 disabled:opacity-60"
      >
        <Send size={16} />
        {status === "submitting" ? dict.contact.submitting : dict.contact.submit}
      </button>
    </form>
  );
}
