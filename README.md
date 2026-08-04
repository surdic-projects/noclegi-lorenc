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

The form (`components/BookingForm.tsx`) opens the user's mail client with a pre-filled inquiry to `site.email` (currently `noclegilorenc@gmail.com`). When you have a backend or service like Resend, Formspree, or Plunk, replace the `onSubmit` body with a `fetch('/api/inquiry', ...)` call.

## Deployment

The site is exported as fully static HTML (`output: "export"` in `next.config.ts`) and deployed to **GitHub Pages** by [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) on every push to `main`.

### One-time setup

1. In the repo: **Settings → Pages → Source: GitHub Actions**.
2. Push to `main`. The workflow builds the site and publishes it to `https://<user>.github.io/<repo>/`.

### Custom domain

The site is served on **zawoznoclegi.net** — enforced by `public/CNAME`. If you ever switch back to project-page URLs (`https://<user>.github.io/<repo>/`), delete `public/CNAME` and add a repo variable `NEXT_PUBLIC_BASE_PATH` set to `/<repo>`.

### Local static build

```bash
NEXT_PUBLIC_BASE_PATH="" npm run build
npx serve out
```

The build writes 21 prerendered routes plus `sitemap.xml` and `robots.txt` into `out/`. No server, database, or env vars are needed at runtime.

## Tech notes

- Next.js 15 App Router, server components by default
- Client components only where interaction is needed (nav, form, gallery lightbox, motion)
- Tailwind theme extends a custom palette (`forest`, `lake`, `sand`, `charcoal`) and two font stacks (`sans`, `display`)
- Fonts loaded from Google Fonts in `app/layout.tsx` — swap to `next/font` for offline builds
- All animations are `Framer Motion` with `viewport={{ once: true }}` to keep things lightweight
