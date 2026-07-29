# Noclegi Jola i Adam Lorenc — Website

Modern multilingual marketing site for a family-run guesthouse in **Zawóz, Bieszczady, Poland** (4 rooms + 1 family apartment near Lake Solina).

Built with **Next.js 15 (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick start

```bash
npm install
npm run dev
```

The site runs on http://localhost:3000 and redirects to `/pl` (default locale). Switch to `/en` or `/de` for English and German.

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint with Next's ESLint preset |

## Project structure

```
app/
  layout.tsx               root HTML, fonts, base <head>
  page.tsx                 redirect to /{defaultLocale}
  sitemap.ts / robots.ts   SEO basics
  [locale]/
    layout.tsx             nav + footer + JSON-LD per locale
    page.tsx               home
    accommodation/page.tsx 4 rooms + apartment
    gallery/page.tsx       filterable masonry
    attractions/page.tsx   Bieszczady highlights
    pricing/page.tsx       3 pricing tiers + seasons
    contact/page.tsx       booking form + Google map
components/                presentational + interactive UI
lib/
  site.ts                  site config (phone, email, geo, locales)
  data.ts                  rooms, attractions, pricing, gallery, reviews
  i18n.ts                  PL / EN / DE dictionaries
```

## Editing content

All copy is centralized — no need to touch the pages to change wording or prices.

| What you want to change | Edit |
| ----------------------- | ---- |
| Phone, e-mail, address, geo coordinates | `lib/site.ts` |
| Room names / descriptions / amenities / price | `lib/data.ts` → `rooms` |
| Attractions | `lib/data.ts` → `attractions` |
| Pricing tiers and seasonal info | `lib/data.ts` → `pricingTiers`, `seasonalPricing` |
| Gallery photos | `lib/data.ts` → `galleryItems` |
| Guest reviews | `lib/data.ts` → `reviews` |
| Any UI copy / labels / hero text | `lib/i18n.ts` (per locale) |

### Replacing placeholder photos

Every image currently uses Unsplash via `https://images.unsplash.com/...`. To replace them with real photos:

1. Drop final photos into `public/photos/` (e.g. `public/photos/rooms/fir-1.jpg`).
2. In `lib/data.ts` swap the Unsplash URL for the local path: `image: "/photos/rooms/fir-1.jpg"`.
3. Optionally remove `images.unsplash.com` from `next.config.ts` once no Unsplash URL remains.

### Replacing the placeholder phone numbers

Update `phone`, `phoneRaw`, `whatsapp`, `whatsappRaw`, and `email` in `lib/site.ts`.

## Internationalisation

- Default locale: **Polish (`pl`)**
- Supported: `pl`, `en`, `de`
- URL pattern: `/pl/...`, `/en/...`, `/de/...`
- Language switcher lives in the top navigation
- All translatable strings are typed via `Translated = Record<Locale, string>`

To add a fourth language, extend `site.locales`, add the new entries in `lib/i18n.ts`, and add the new key to every `Translated` object in `lib/data.ts`.

## SEO

- Per-page `generateMetadata()` (title, description, OG, canonical, hreflang)
- JSON-LD `LodgingBusiness` in `components/StructuredData.tsx` (rendered in every locale layout)
- Auto-generated `sitemap.xml` and `robots.txt`
- Primary keywords already targeted in copy: *noclegi Zawóz, noclegi Solina, pokoje nad Soliną, apartament Zawóz, noclegi Bieszczady, accommodation Lake Solina, Unterkunft Solina, Urlaub Bieszczady*

## Booking form

The form (`components/BookingForm.tsx`) currently opens the user's mail client with a pre-filled inquiry to `kontakt@noclegi-lorenc.pl`. When you have a backend or service like Resend, Formspree, or Plunk, replace the `onSubmit` body with a `fetch('/api/inquiry', ...)` call.

## Deployment

The project is packaged as a self-contained Docker image using Next.js's `output: "standalone"` bundle.

### Build

```bash
docker build -t noclegi-lorenc .
```

### Run locally

```bash
docker run --rm -p 3000:3000 noclegi-lorenc
```

Then open http://localhost:3000.

### Files that drive the deployment

- `Dockerfile` — three-stage build (`deps` → `builder` → `runner`). The runner stage runs as non-root `nextjs:1001` and copies only the standalone server, static assets, and `public/`. No `node_modules` are shipped.
- `deployment.json` — deployment manifest (name, port, env, resources) consumed by our deploy pipeline.
- `.dockerignore` — excludes `node_modules`, `.next`, `.git`, the raw `zdjecia/` photo source folder, and other authoring artefacts.
- `next.config.ts` sets `output: "standalone"` — required by the Dockerfile's COPY steps.

### Runtime

- Serves on port `3000`, binds to `0.0.0.0`
- Reads no env vars at runtime beyond `NODE_ENV=production` (already set by the runner stage)
- Static pages (all 21 routes) are prerendered at build time; no external database or API is required to serve the site

## Tech notes

- Next.js 15 App Router, server components by default
- Client components only where interaction is needed (nav, form, gallery lightbox, motion)
- Tailwind theme extends a custom palette (`forest`, `lake`, `sand`, `charcoal`) and two font stacks (`sans`, `display`)
- Fonts loaded from Google Fonts in `app/layout.tsx` — swap to `next/font` for offline builds
- All animations are `Framer Motion` with `viewport={{ once: true }}` to keep things lightweight
