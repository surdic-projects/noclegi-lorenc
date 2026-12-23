# SEO audit — zawoznoclegi.net, 2026-12-22

**Summary:** The site was well written and fast to build on, but it was hard for Google to read correctly and very heavy on phones. Every page told Google it was Polish, half the pages had no main heading, every link and sitemap entry pointed at a redirect, and a phone downloaded 14–90 MB of photos per page. All of that is fixed on the branch `seo-audit`. What is left is on Cloudflare (HTTPS redirect, HSTS, security headers, caching; see [cloudflare.md](cloudflare.md)) and a few facts only the owners can confirm (list at the end).

Quick wins still open: the Cloudflare settings (15 minutes, fixes most of the Pulse security score), and approving the titles below.

| # | Area | Issue | Impact | Evidence | Fix | Priority |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Languages | Every page said `<html lang="pl">`, the English and German ones too | High | `curl https://zawoznoclegi.net/en/pricing/` | **Done.** Each locale renders its own `<html lang>` | 1 |
| 2 | Indexing | Canonicals, hreflang, sitemap and internal links had no trailing slash, but GitHub Pages answers `/pl/accommodation` with a 301 to `/pl/accommodation/`, so every one of them pointed at a redirect | High | `curl -I https://zawoznoclegi.net/pl/accommodation` → 301 | **Done.** One format (with slash) everywhere; build crawl finds 0 links that would redirect | 1 |
| 3 | Indexing | `robots.txt` disallowed `/_next/`, i.e. the CSS and JavaScript Google needs to render the pages | High | live `robots.txt` | **Done.** Everything allowed; sitemap listed | 1 |
| 4 | Headings | Accommodation, pricing, gallery, attractions and contact had no `<h1>`; several pages skipped heading levels; the footer used `h3`/`h4` | High | rendered HTML | **Done.** Exactly one `h1` per page, headings in order | 2 |
| 5 | Speed | Photos were served as 4–8 MB originals (`unoptimized`): 14 MB on the home page, 38 MB on accommodation, 90 MB on gallery | High | Lighthouse, Pulse "images 13.3 MB" | **Done.** Build step writes WebP at 384–1920 px; `next/image` picks the right size. Pages now weigh 0.3–0.6 MB | 1 |
| 6 | Speed | The largest paint on most pages was the cookie banner text, which only appeared after JavaScript loaded. The hero photo didn't count because Chrome ignores images filling the whole screen. The first photo on accommodation and gallery was lazy-loaded | High | Lighthouse LCP element | **Done.** Banner is in the HTML, hero is 3 rem shorter than the screen, first photos load first | 2 |
| 7 | Legal | Fonts loaded from Google's servers (visitor IP sent to Google without consent; a German court awarded damages for this in 2022) | Medium | Pulse, network log | **Done.** Fonts self-hosted through `next/font` | 2 |
| 8 | Legal / speed | Contact page embedded a Google Maps iframe (loads Google before any consent, about 0.4 MB) | Medium | contact page network log | **Done.** House photo linking to Google Maps, plus a "directions" button | 2 |
| 9 | Structured data | JSON-LD claimed opening hours and other unconfirmed fields, duplicated the business as an `Organization`, and the rating in it was not visible on the page | Medium | rendered JSON-LD | **Done.** One `LodgingBusiness` built from the site data (address, geo, phone, prices, check-in/out, cash only, no pets); rooms as `HotelRoom`/`Suite`; breadcrumbs; the rating is now shown on the home page. Note: Google shows no review stars for a business's own rating on its own site | 2 |
| 10 | Titles | Titles mixed `|` and `—`, several had neither place nor query ("Prices — Noclegi Lorenc, Zawóz") | Medium | `<title>` per page | **Done, needs approval.** Table below | 2 |
| 11 | Descriptions | Two different walking times (5 and 10 minutes), contact said "38-610 Solina" while the address says Zawóz | Medium | meta descriptions | **Done, needs approval.** Table below; the facts themselves are open questions | 2 |
| 12 | Sharing | Link previews (WhatsApp, Facebook) used the 4–8 MB original photo, which those apps skip | Medium | `og:image` | **Done.** 1200×630 JPEG per page (30–210 KB) | 3 |
| 13 | Security | No HTTP→HTTPS redirect, no HSTS, no security headers | High | Pulse, `curl -I http://zawoznoclegi.net/pl/` → 200 | **Open: Cloudflare.** Steps in [cloudflare.md](cloudflare.md) | 1 |
| 14 | Caching | Everything is cached 4 hours by browsers, so repeat visitors re-download it | Medium | `cache-control: max-age=14400` | **Open: Cloudflare.** Cache rules in [cloudflare.md](cloudflare.md) | 2 |
| 15 | Domain | `www.zawoznoclegi.net` has no DNS record, so anyone typing it gets an error | Low | `dig www.zawoznoclegi.net` | **Open: Cloudflare.** Record + redirect in [cloudflare.md](cloudflare.md) | 3 |
| 16 | Accessibility | Brown buttons with white text had 3.2:1 contrast (needs 4.5:1); language button's accessible name didn't contain "PL"; invalid list markup on accommodation | Low | Lighthouse accessibility 89–96 | **Done.** Buttons one shade darker (5.75:1); Lighthouse accessibility 100 on every page measured (home, accommodation, gallery, pricing, contact) | 3 |
| 17 | AI assistants | No `/llms.txt` | Low | Pulse | **Done.** Generated from the same data as the sitemap | 4 |
| 18 | JavaScript | Framer Motion shipped on every page for simple fade-ins | Low | build output | **Done.** CSS only; first-load JS per page down 40–47 kB (e.g. home 164 → 123 kB) | 4 |
| 19 | JavaScript | ~11 KB of old-browser code that Next.js 15 always ships | Low | Lighthouse "legacy JavaScript" | **Open.** Goes away with Next.js 16; upgrade is a separate decision | 4 |
| 20 | 404 | Missing pages showed Next.js' default English "This page could not be found" | Low | `/nope/` | **Done.** Own Polish 404 with links to the three languages | 4 |

**Action plan:** 1) Cloudflare settings (#13–15). 2) Approve or change the titles and descriptions below and answer the open questions. 3) After deploying: Search Console (submit the sitemap, request indexing of the home page), Rich Results Test on the home and accommodation pages, a new Pulse scan. 4) Later: the list at the end.

**Not checked:**

- Cloudflare itself. Nothing was changed there and I have no access. The SSL mode currently set isn't visible from outside.
- Search Console (no access): what Google has indexed, real queries, click rates.
- Google Business Profile and listings (Booking, nocowanie.pl etc.): whether name, address and phone match the site.
- Structured data in Google's Rich Results Test: it needs the deployed page. The graphs parse as JSON and only state facts that are on the page.
- The new English and German titles and descriptions were written by me, not by a native speaker; please have someone read them.
- Browsers other than Chrome; real phones (only emulated ones at 390 px and Lighthouse's Moto G).
- The GitHub Actions build. The image step was run with Node 20 like CI, and the lockfile contains the Linux build of `sharp`, but the workflow itself hasn't run.
- Google Analytics after consent: the script and a collect request were seen with the proposed CSP, but the hit was blocked in the test, so nothing reached the GA account.

## How it was checked

- Production build served locally (gzip), compared against the same build of `main`.
- Lighthouse 12, mobile, both with simulated throttling (what PageSpeed Insights uses) and with real (devtools) throttling.
- A Playwright script on 12 pages at 390 px and 1440 px: status, `lang`, one `h1`, no image without `alt`, no broken image, no horizontal scroll, nothing left hidden after scrolling to the bottom, no console errors.
- Mobile menu, language switcher, gallery lightbox (Escape, focus return) and cookie banner (first visit, returning visitor, accept, reopen from the footer) clicked through.
- Pages with JavaScript off: all content present and visible.
- Every internal link, image and `srcset` entry in the build, plus all URLs in `sitemap.xml` and `llms.txt`, resolve to a file.
- The proposed Content-Security-Policy applied to the build with Google Analytics enabled: no violations.

## Lighthouse, mobile, before → after

| Page | Performance (simulated) | Performance (devtools) | LCP (devtools) | Page weight | Accessibility |
| --- | --- | --- | --- | --- | --- |
| Home `/pl/` | 77 → 84 | 83 → 96 | 3.7 → 2.6 s | 14.1 MB → 0.57 MB | 96 → 100 |
| Accommodation | 74 → 93 | 94 → 98 | 3.0 → 2.0 s | 37.6 MB → 0.56 MB | 89 → 100 |
| Gallery | 72 → 89 | 94 → 98 | 3.0 → 2.0 s | 90.3 MB → 0.62 MB | 96 → 100 |
| Contact | 81 → 89 | 95 → 99 | 2.9 → 1.6 s | 0.9 MB → 0.5 MB | 96 → 100 |

SEO and best practices were 100 before and after. Simulated numbers are the pessimistic estimate Lighthouse also uses on PageSpeed Insights; devtools numbers come from a real throttled load. Cloudflare caching (#14) will help repeat visits, which neither measures.

## Pulse report findings

| Pulse finding | Status |
| --- | --- |
| No HTTP→HTTPS redirect | Cloudflare: Always Use HTTPS |
| No HSTS | Cloudflare: HSTS |
| Missing CSP, X-Content-Type-Options, Referrer-Policy | Cloudflare: response header rule. Referrer-Policy is also in the HTML now |
| Fonts from Google | Fixed |
| No `/llms.txt` | Fixed |
| Images 13.3 MB too large | Fixed: home page 0.57 MB in total |
| 9.6 MB re-downloaded on every visit | Mostly fixed by the smaller images; the rest is the Cloudflare cache rules |
| 2 render-blocking files | Partly. The Google Fonts stylesheet is gone; the site's own two CSS files remain. Inlining them was tried and made the largest paint slower, so it was dropped |
| ~12 KB legacy JavaScript | Open: Next.js 16 upgrade |

## Titles for approval

Rule: the query the page answers first, ≤ 60 characters, brand last. The home page puts the name first, then what and where. Prices come from the room data, so they update with it.

| Page | Current | Proposed (on the branch) | Reason |
| --- | --- | --- | --- |
| `/pl/` | Noclegi Zawóz nad Soliną \| Noclegi Lorenc | **A:** Noclegi Lorenc – pokoje i apartamenty w Zawozie nad Soliną<br>**B:** Noclegi Zawóz nad Soliną od 80 PLN · Noclegi Lorenc<br>**C:** Noclegi Lorenc – noclegi w Zawozie nad Soliną od 80 PLN | A follows the home-page rule (name, then what and where). B leads with the search phrase and the price. C is in between |
| `/pl/accommodation/` | Pokoje i apartamenty w Zawozie \| Noclegi Lorenc | Pokoje i apartamenty w Zawozie nad Soliną · Noclegi Lorenc | Adds the lake people search for |
| `/pl/pricing/` | Cennik pokoi i apartamentów \| Noclegi Lorenc | Cennik noclegów w Zawozie – od 80 PLN · Noclegi Lorenc | Place and price in the title |
| `/pl/gallery/` | Galeria zdjęć — Noclegi Lorenc, Zawóz | Zdjęcia pokoi i apartamentów w Zawozie · Noclegi Lorenc | Says what the photos show |
| `/pl/attractions/` | Atrakcje w okolicy Soliny i Bieszczad | Atrakcje nad Soliną i w okolicy Zawozu · Noclegi Lorenc | Brand was missing |
| `/pl/contact/` | Kontakt i rezerwacja \| Noclegi Lorenc | Kontakt i rezerwacja · Noclegi Lorenc | Separator only |
| `/en/` | Lake Solina Accommodation \| Noclegi Lorenc | **A:** Noclegi Lorenc – Rooms & Apartments by Lake Solina<br>**B:** Lake Solina Accommodation from 80 PLN · Noclegi Lorenc | As for `/pl/` |
| `/en/accommodation/` | Rooms & Apartments in Zawóz \| Noclegi Lorenc | Rooms & Apartments in Zawóz, Lake Solina · Noclegi Lorenc | Foreign guests know the lake, not the village |
| `/en/pricing/` | Prices — Noclegi Lorenc, Zawóz | Prices: Rooms from 80 PLN per Person · Noclegi Lorenc | Price in the title |
| `/en/gallery/` | Photo Gallery — Noclegi Lorenc, Zawóz | Photos of Our Rooms, Apartments & House · Noclegi Lorenc | Says what the photos show |
| `/en/attractions/` | Things to Do in Bieszczady & Solina | Things to Do around Lake Solina · Noclegi Lorenc | Common search phrase, brand added |
| `/en/contact/` | Contact & Booking \| Noclegi Lorenc | Contact & Booking · Noclegi Lorenc | Separator only |
| `/de/` | Unterkunft am Solina-See \| Noclegi Lorenc | **A:** Noclegi Lorenc – Zimmer & Apartments am Solina-See<br>**B:** Unterkunft am Solina-See ab 80 PLN · Noclegi Lorenc | As for `/pl/` |
| `/de/accommodation/` | Zimmer & Apartments in Zawóz \| Noclegi Lorenc | Zimmer & Apartments in Zawóz am Solina-See · Noclegi Lorenc | Lake added |
| `/de/pricing/` | Preise — Noclegi Lorenc, Zawóz | Preise: Zimmer ab 80 PLN pro Person · Noclegi Lorenc | Price in the title |
| `/de/gallery/` | Galerie — Noclegi Lorenc, Zawóz | Fotos der Zimmer, Apartments und des Hauses · Noclegi Lorenc | Says what the photos show |
| `/de/attractions/` | Ausflüge in Bieszczady & Solina | Ausflugsziele am Solina-See · Noclegi Lorenc | Common search phrase, brand added |
| `/de/contact/` | Kontakt & Buchung \| Noclegi Lorenc | Kontakt & Buchung · Noclegi Lorenc | Separator only |

`/lody/` is unchanged.

## Descriptions for approval

Rule: 120–160 characters, starts with what was searched for, gives a reason to click, only facts that are on the site.

| Page | Current | Proposed (on the branch) |
| --- | --- | --- |
| `/pl/` | Noclegi w Zawozie u Joli i Adama Lorenc — pokoje i apartamenty 10 min od Jeziora Solińskiego. Prywatne łazienki, parking, ogród z grillem. | Noclegi w Zawozie nad Soliną: 4 pokoje z prywatnymi łazienkami i 2 apartamenty rodzinne. Parking, ogród z grillem, Wi-Fi. Od 80 PLN za osobę. |
| `/pl/accommodation/` | Cztery pokoje 2- i 3-osobowe oraz dwa apartamenty rodzinne z aneksem kuchennym, klimatyzacją i balkonem — spokojny wypoczynek w Bieszczadach. | Pokoje 2- i 3-osobowe z prywatną łazienką oraz 2 apartamenty rodzinne z aneksem kuchennym, klimatyzacją i balkonem. Pokoje od 80, apartamenty od 125 PLN. |
| `/pl/pricing/` | Pokoje od 80 PLN i apartamenty od 125 PLN za osobę za noc. W cenie Wi-Fi, parking oraz ogród z grillem. Zapraszamy do rezerwacji. | Pokoje od 80 PLN, apartamenty od 125 PLN za osobę za noc. W cenie pościel, Wi-Fi, parking i ogród z grillem. Płatność wyłącznie gotówką. |
| `/pl/gallery/` | Nasze pokoje, apartamenty, wspólny aneks kuchenny, ogród oraz Jezioro Solińskie i bieszczadzkie krajobrazy w jednym miejscu. | Zobacz pokoje, apartamenty, wspólny aneks kuchenny i ogród, zanim zarezerwujesz. Do tego dom w Zawozie i Jezioro Solińskie z lotu ptaka. |
| `/pl/attractions/` | Jezioro Solińskie, zapora w Solinie z koleją gondolową, szlaki bieszczadzkie, punkty widokowe i lokalne karczmy w zasięgu ręki. | Co robić nad Soliną: plaże i sporty wodne, zapora z koleją gondolową, szlaki i punkty widokowe w Bieszczadach, wędkowanie i jazda konna w pobliżu. |
| `/pl/contact/` | Zarezerwuj pobyt telefonicznie, przez WhatsApp lub e-mail. Zawóz 78, 38-610 Solina — pomożemy zaplanować Twój urlop nad Soliną. | Zarezerwuj nocleg w Zawozie: zadzwoń lub napisz na WhatsApp +48 725 858 922 albo wyślij e-mail. Zawóz 78, Bieszczady. Zameldowanie od 14:00. |
| `/en/` | Family-run guesthouse in Zawóz — comfortable rooms and apartments a 10-min walk from Lake Solina. Private bathrooms, garden with BBQ, quiet setting. | Family-run guesthouse in Zawóz by Lake Solina: 4 rooms with private bathrooms and 2 family apartments. Parking, garden with BBQ, Wi-Fi. From 80 PLN per person. |
| `/en/accommodation/` | Four rooms for 2–3 guests with private bathrooms and two family apartments with kitchenette, AC and balcony — a quiet stay in Bieszczady. | Rooms for 2–3 guests with a private bathroom, and 2 family apartments with kitchenette, air conditioning and balcony. Rooms from 80, apartments from 125 PLN. |
| `/en/pricing/` | Rooms from 80 PLN and apartments from 125 PLN per person per night. Wi-Fi, parking and garden with BBQ included. Contact us for a quote. | Rooms from 80 PLN and apartments from 125 PLN per person per night. Bed linen, Wi-Fi, parking and the garden with BBQ included. Cash payment only. |
| `/en/gallery/` | Our rooms, apartments, shared kitchenette, garden and surroundings — Lake Solina and the Bieszczady landscape. | See the rooms, apartments, shared kitchenette and garden before you book, plus aerial photos of the house in Zawóz and Lake Solina. |
| `/en/attractions/` | Lake Solina, the Solina dam gondola, Bieszczady hiking trails, scenic viewpoints and traditional inns — all within easy reach. | What to do by Lake Solina: beaches and water sports, the Solina dam and gondola lift, Bieszczady trails and viewpoints, fishing and horse riding nearby. |
| `/en/contact/` | Book by phone, WhatsApp or email. Zawóz 78, 38-610 Solina, Poland — we'll help you plan your stay by Lake Solina. | Book your stay in Zawóz by phone or WhatsApp on +48 725 858 922, or by email. Zawóz 78, Bieszczady, Poland. Check-in from 2:00 PM, check-out until 10:00 AM. |
| `/de/` | Familiengeführte Pension in Zawóz — komfortable Zimmer und Apartments, 10 Minuten zu Fuß zum Solina-See. Eigene Bäder, Garten mit Grill, ruhige Lage. | Familiengeführte Pension in Zawóz am Solina-See: 4 Zimmer mit eigenem Bad und 2 Familienapartments. Parkplatz, Garten mit Grill, WLAN. Ab 80 PLN pro Person. |
| `/de/accommodation/` | Vier Zimmer für 2–3 Gäste mit eigenem Bad und zwei Familienapartments mit Küchenzeile, Klimaanlage und Balkon — Ruhe in den Bieszczady. | Zimmer für 2–3 Gäste mit eigenem Bad und 2 Familienapartments mit Küchenzeile, Klimaanlage und Balkon. Zimmer ab 80, Apartments ab 125 PLN. |
| `/de/pricing/` | Zimmer ab 80 PLN und Apartments ab 125 PLN pro Person pro Nacht. WLAN, Parkplatz und Garten mit Grill inklusive. Angebot anfragen. | Zimmer ab 80 PLN, Apartments ab 125 PLN pro Person und Nacht. Bettwäsche, WLAN, Parkplatz und Garten mit Grill inklusive. Nur Barzahlung. |
| `/de/gallery/` | Unsere Zimmer, Apartments, Gemeinschaftsküche, den Garten und die Umgebung — Solina-See und die Bieszczady-Landschaft. | Sehen Sie Zimmer, Apartments, Gemeinschaftsküche und Garten vor der Buchung, dazu Luftaufnahmen des Hauses in Zawóz und des Solina-Sees. |
| `/de/attractions/` | Solina-See, Solina-Staudamm mit Gondelbahn, Bieszczady-Wanderwege, Aussichtspunkte und Wirtshäuser — alles ganz in der Nähe. | Was tun am Solina-See: Strände und Wassersport, Staudamm mit Gondelbahn, Wanderwege und Aussichtspunkte in den Bieszczady, Angeln und Reiten in der Nähe. |
| `/de/contact/` | Buchen Sie telefonisch, per WhatsApp oder E-Mail. Zawóz 78, 38-610 Solina, Polen — wir helfen Ihnen bei der Planung Ihres Aufenthalts. | Buchen Sie Ihren Aufenthalt in Zawóz telefonisch oder per WhatsApp unter +48 725 858 922 oder per E-Mail. Zawóz 78, Bieszczady, Polen. Check-in ab 14:00 Uhr. |

The walking time was left out of every description until question 1 below is answered.

## Other changes worth knowing

- **Look:** the brown buttons are one shade darker (contrast). The hero is 3 rem shorter than the screen, so the photo counts as the page's main image. The header stays solid, as it already looked on the live site. The contact page shows a house photo linking to Google Maps instead of the embedded map.
- **Rating:** "★ 4,9 / 5 · 87 opinii gości" is now shown above the reviews on the home page, because structured data may only state what visitors can see. The numbers live in `src/lib/site.ts`.
- **Opening hours** were removed from the structured data; check-in and check-out times are there instead.
- **Horse-riding photo** is now served from the site instead of Unsplash (it is still the same stock photo).
- **Build:** `npm run build` first resizes photos (`sharp`, about 10 s locally, only new or changed photos); Framer Motion was removed.

## Open questions for the owners

1. **Walk to the lake: 5 or 10 minutes?** The hero and the attraction card say 5, the "why us" section and the old descriptions said 10.
2. **Rating 4.9 from 87 reviews:** from which platform, and is it current? It should be updated when it changes, or removed.
3. **Postal town for 38-610:** Zawóz, Solina or Polańczyk? The site says Zawóz, the old contact description said Solina. It should match the Google Business Profile exactly.
4. **Opening hours:** were the hours in the old structured data real? They were removed.
5. **Booking portals:** is the house listed on Booking.com, nocowanie.pl or similar? Those profiles should be linked in the structured data and show the same name, address and phone.
6. **Home heading** "Twoje miejsce nad Soliną" contains neither "noclegi" nor "Zawóz". Something like "Noclegi w Zawozie nad Soliną" would help; it's a copy decision.
7. **AI crawlers:** Cloudflare's managed `robots.txt` blocks AI training crawlers (GPTBot, ClaudeBot, Google-Extended…) but not the assistants that fetch a page when a user asks. That's a reasonable default; say if you want it changed.

## Later

- **Polish URLs** (`/pl/noclegi/` instead of `/pl/accommodation/`), or Polish at the root without `/pl/`: needs 301 redirects for every old URL. GitHub Pages can't do them; Cloudflare redirect rules or Cloudflare Pages can.
- **Next.js 16** removes the legacy JavaScript (#19).
- **Node 20 in CI** reached end of life in April 2026; the workflow should move to Node 22 or 24.
- **Deploy size:** the original photos (~190 MB) are still in `public/` and uploaded on every deploy, though no page uses them any more. They could move out of `public/`, keeping only the resized copies.
- **`/lody/`:** accessibility 96 because of pink-on-white contrast in its own design.
- **Home gallery grid** leaves empty cells on desktop (also on the live site); `grid-flow-dense` would close them.
- **`/.well-known/security.txt`** needs a contact address for security reports.
- After 3–4 weeks in Search Console: look for pages at positions 1–5 with weak click rates, and change only their title and description.
