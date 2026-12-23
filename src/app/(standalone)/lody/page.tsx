import Link from "next/link";
import { site } from "@/lib/site";

const mapsQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.postal} ${site.address.city}`
);
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
const reviewsUrl = `https://www.google.com/maps/search/?api=1&query=Lody+tajskie+Zawóz`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "IceCreamShop",
  name: "Lody tajskie Zawóz",
  description:
    "Świeżo skręcane lody tajskie (Thai rolled ice cream) i kawa w Zawozie nad Jeziorem Solińskim.",
  url: `${site.url}/lody/`,
  telephone: site.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.geo.lat,
    longitude: site.geo.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "11:00",
      closes: "19:00",
    },
  ],
  paymentAccepted: "Cash, Credit Card",
  servesCuisine: ["Ice cream", "Waffles", "Coffee"],
  priceRange: "$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "229",
    bestRating: "5",
    worstRating: "1",
  },
};

export default function LodyPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fff4ea] via-[#ffe4ec] to-[#ffe0cc] text-[#3a1f2b]">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Playful blob decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#ffb3c6] opacity-60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-24 -right-32 h-[380px] w-[380px] rounded-full bg-[#ffd166] opacity-60 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-[#a8e6cf] opacity-50 blur-3xl"
      />

      <main className="relative mx-auto max-w-5xl px-5 pb-24 pt-10 sm:px-8 sm:pt-16">
        {/* Tiny top bar */}
        <div className="flex items-center justify-between text-[13px] font-medium tracking-wide text-[#7a3b52]/80">
          <span className="inline-flex items-center gap-2">
            <span className="text-lg">🍦</span>
            <span>Lody tajskie · Zawóz</span>
          </span>
          <Link
            href="/pl/"
            className="rounded-full border border-[#7a3b52]/20 bg-white/60 px-3 py-1.5 backdrop-blur-sm transition-colors hover:bg-white"
          >
            ← Noclegi Lorenc
          </Link>
        </div>

        {/* Hero */}
        <section className="mt-14 sm:mt-20">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b] shadow-sm ring-1 ring-[#ff8fab]/20 backdrop-blur">
            <span>Zawóz 78 · Bieszczady</span>
          </div>

          <h1
            className="mt-6 font-display text-[54px] leading-[0.95] text-[#2b0f1c] sm:text-[86px]"
            style={{ letterSpacing: "-0.03em", fontWeight: 600 }}
          >
            Świeżo skręcane
            <br />
            <span className="italic text-[#e6446e]">lody tajskie</span>
            <br />
            nad Soliną.
          </h1>

          <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#5b3243]/90 sm:text-[19px]">
            Robimy je na Twoich oczach — z mrożonej płyty, zwinięte w róże,
            posypane tym, na co masz ochotę. Do tego dobra kawa i widok na
            Bieszczady. Wpadnij, kiedy tylko przechodzisz obok.
          </p>
          <p className="mt-3 max-w-2xl text-[15px] italic leading-[1.6] text-[#5b3243]/70">
            Fresh Thai rolled ice cream & coffee, made in front of you — right
            in the heart of the Bieszczady mountains by Lake Solina.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${site.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#e6446e] px-6 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-[#e6446e]/25 transition-all hover:-translate-y-0.5 hover:bg-[#d63c62] hover:shadow-xl"
            >
              <span>📞</span> Zadzwoń · {site.phone}
            </a>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#2b0f1c]/20 bg-white/70 px-6 py-3.5 text-[15px] font-semibold text-[#2b0f1c] backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <span>🗺️</span> Jak dojechać
            </a>
          </div>

          {/* Rating chip */}
          <div className="mt-10 inline-flex items-center gap-3 rounded-2xl bg-white/80 px-5 py-3 shadow-sm ring-1 ring-black/5 backdrop-blur">
            <div className="text-2xl leading-none">⭐</div>
            <div>
              <div className="text-[15px] font-bold text-[#2b0f1c]">
                5,0 / 5 w Google
              </div>
              <div className="text-[13px] text-[#5b3243]/80">
                ponad 200 opinii · 182 z 187 to pięć gwiazdek
              </div>
            </div>
          </div>
        </section>

        {/* Menu */}
        <section className="mt-24 sm:mt-32">
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b]">
            Menu · What we serve
          </div>
          <h2
            className="mt-2 font-display text-[36px] leading-tight text-[#2b0f1c] sm:text-[44px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Co u nas zjesz.
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <MenuCard
              icon="🍦"
              iconBg="#ffe0e9"
              title="Lody tajskie"
              subtitle="Thai rolled ice cream"
              intro="Baza śmietankowa + Twój wybrany smak, mieszane na zimnej płycie i zwijane w różyczki. Wybierz jeden składnik i stwórz swój lód."
              items={[
                { name: "Lody tajskie · Twój smak", price: "17 zł" },
              ]}
              footnote="Ozdoby: posypki, orzeszki, żelki, owoce, polewa, cynamon."
            />
            <MenuCard
              icon="🧇"
              iconBg="#ffe9c9"
              title="Gofry bąbelkowe"
              subtitle="Bubble waffles"
              intro="Wypiekane na miejscu, chrupiące na zewnątrz, puszyste w środku. Wybierz swój sposób."
              items={[
                { name: "Z cukrem pudrem", price: "20 zł" },
                { name: "Z Nutellą", price: "20 zł" },
                { name: "Z bitą śmietaną i owocami", price: "22 zł" },
                {
                  name: "Z bitą śmietaną i słodkościami",
                  price: "22 zł",
                  hint: "Kinder Bueno · Kinder Chocolate · Oreo · Kit Kat",
                },
              ]}
            />
            <MenuCard
              icon="🍟"
              iconBg="#ffd8b8"
              title="Słodkie frytki"
              subtitle="Sweet bubble fries"
              intro="Chrupiące „frytki” z ciasta gofrowego — na słodko, do dzielenia albo dla siebie."
              items={[
                { name: "Z cukrem pudrem", price: "15 zł" },
                { name: "Z sosem", price: "15 zł" },
              ]}
            />
            <MenuCard
              icon="🥤"
              iconBg="#d4e7c9"
              title="Napoje"
              subtitle="Cold drinks"
              intro="Coś zimnego do lodów albo zamiast — świetne po dniu nad wodą."
              items={[
                { name: "Kawa mrożona · zwykła", price: "13 zł" },
                { name: "Kawa mrożona · z bitą śmietaną", price: "15 zł" },
                { name: "Granita", price: "10 zł" },
              ]}
            />
          </div>

          <p className="mt-8 text-[13px] italic text-[#5b3243]/70">
            Ceny na podstawie menu z sezonu 2025 — aktualną kartę zawsze
            znajdziesz w lokalu. · Prices from the 2025 season menu; the
            in-shop board is the source of truth.
          </p>
        </section>

        {/* Flavours */}
        <section className="mt-24">
          <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b]">
            Smaki · Flavours
          </div>
          <h2
            className="mt-2 font-display text-[36px] leading-tight text-[#2b0f1c] sm:text-[44px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Wybierz swój.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-[1.65] text-[#5b3243]/90">
            Do bazy śmietankowej dorzucamy jeden składnik z listy poniżej — z
            tego robimy Twoje różyczki. Owoc albo słodycz, jak masz ochotę.
          </p>

          <div className="mt-10">
            <div className="flex items-center gap-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b]">
                Owoce · Fruits
              </div>
              <div className="h-px flex-1 bg-[#2b0f1c]/10" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Flavour emoji="🍌" name="Banan" en="Banana" bg="#fff2b8" />
              <Flavour emoji="🍓" name="Truskawka" en="Strawberry" bg="#ffd6df" />
              <Flavour emoji="🫐" name="Jagoda" en="Blueberry" bg="#d5dcf0" />
              <Flavour emoji="🍇" name="Malina" en="Raspberry" bg="#f2c9d6" />
            </div>
          </div>

          <div className="mt-10">
            <div className="flex items-center gap-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b]">
                Słodycze · Sweets
              </div>
              <div className="h-px flex-1 bg-[#2b0f1c]/10" />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Flavour emoji="🍪" name="Oreo" en="Cookies & cream" bg="#e2d6cc" />
              <Flavour emoji="🍫" name="Kinder Bueno" en="Kinder Bueno" bg="#e6cfb8" />
              <Flavour
                emoji="🍫"
                name="Kinder Chocolate"
                en="Kinder Chocolate"
                bg="#e8d3bf"
              />
              <Flavour emoji="🟤" name="Schoko Bons" en="Schoko Bons" bg="#e1cdb6" />
              <Flavour emoji="🌰" name="Chałwa" en="Halva" bg="#f0e2c6" />
              <Flavour
                emoji="🌿"
                name="Mięta z czekoladą"
                en="Mint chocolate"
                bg="#d4e7c9"
              />
              <Flavour emoji="🫚" name="Pierniczki" en="Gingerbread" bg="#e6c9a8" />
              <Flavour emoji="🍫" name="Kit Kat" en="Kit Kat" bg="#f5c8c0" />
              <Flavour
                emoji="🥜"
                name="Masło orzechowe"
                en="Peanut butter"
                bg="#f0d6a8"
              />
              <Flavour emoji="🥥" name="Bounty" en="Bounty" bg="#f2ece0" />
              <Flavour
                emoji="🍫"
                name="Nutella Biscuits"
                en="Nutella Biscuits"
                bg="#dcc4b0"
              />
              <Flavour
                emoji="🥥"
                name="Princessa Kokosowa"
                en="Coconut Princessa"
                bg="#f3ede1"
              />
              <Flavour emoji="🍬" name="Michałki" en="Michałki" bg="#e8d5c0" />
              <Flavour emoji="🥧" name="Hanuta" en="Hanuta" bg="#f2dcbc" />
              <Flavour emoji="☕" name="Kawa" en="Coffee" bg="#d9c4b0" />
            </div>
          </div>

          <div className="mt-10 rounded-[24px] bg-white/70 p-6 ring-1 ring-black/5 backdrop-blur sm:p-8">
            <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c14b6b]">
              Ozdoby · Toppings
            </div>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#2b0f1c]">
              Kolorowe posypki · Orzeszki · Żelki · Świeże owoce · Polewa
              czekoladowa · Cynamon
            </p>
            <p className="mt-1 text-[13px] italic text-[#5b3243]/70">
              Sprinkles · Nuts · Jellies · Fresh fruit · Chocolate sauce ·
              Cinnamon
            </p>
          </div>
        </section>

        {/* Info grid */}
        <section className="mt-20">
          <h2
            className="font-display text-[36px] leading-tight text-[#2b0f1c] sm:text-[44px]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Kiedy i gdzie.
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <InfoCard
              icon="🕐"
              label="Godziny · Hours"
              value="11:00 — 19:00"
              hint="codziennie · daily"
            />
            <InfoCard
              icon="📍"
              label="Adres · Address"
              value="Zawóz 78"
              hint="38-610 Zawóz, Bieszczady"
            />
            <InfoCard
              icon="💳"
              label="Płatność · Payment"
              value="Gotówka i karta"
              hint="Cash & card accepted"
            />
            <InfoCard
              icon="📞"
              label="Telefon · Phone"
              value={site.phone}
              hint="WhatsApp też działa"
            />
          </div>
        </section>

        {/* Reviews highlight */}
        <section className="mt-24">
          <div className="overflow-hidden rounded-[32px] bg-gradient-to-br from-[#e6446e] via-[#ff7ba0] to-[#ffb84a] p-8 text-white shadow-xl sm:p-12">
            <div className="grid gap-8 sm:grid-cols-[auto,1fr] sm:items-center">
              <div className="text-center sm:text-left">
                <div className="text-[64px] font-bold leading-none sm:text-[88px]">
                  5,0
                </div>
                <div className="mt-1 text-[18px]">★★★★★</div>
                <div className="mt-1 text-[13px] text-white/80">
                  Google · 213+ opinii
                </div>
              </div>
              <div>
                <h3
                  className="font-display text-[28px] leading-tight sm:text-[36px]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Ludzie wracają. I przyprowadzają swoich.
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-white/90 sm:text-[16px]">
                  W lipcowej migawce z tego roku 182 z 187 opinii było na pięć
                  gwiazdek — to nie średnia z garstki, tylko wynik z długich
                  sezonów robienia lodów dobrze. Zajrzyj do opinii i przekonaj
                  się sam.
                </p>
                <a
                  href={reviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#c14b6b] transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Zobacz opinie w Google →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Location / map CTA */}
        <section className="mt-20">
          <div className="rounded-[32px] bg-white/80 p-8 shadow-sm ring-1 ring-black/5 backdrop-blur sm:p-12">
            <div className="grid gap-8 sm:grid-cols-[1fr,auto] sm:items-end">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.22em] text-[#c14b6b]">
                  Znajdź nas
                </div>
                <h2
                  className="mt-2 font-display text-[36px] leading-tight text-[#2b0f1c] sm:text-[44px]"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  Prosto z drogi na jezioro.
                </h2>
                <p className="mt-3 max-w-lg text-[15px] leading-[1.65] text-[#5b3243]/90">
                  Zawóz 78 leży kilka minut od zatoki i wypożyczalni sprzętu
                  wodnego. Wpadnij po plaży, po rowerze, po szlaku — albo
                  zamiast tego wszystkiego.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2b0f1c]/20 bg-white px-5 py-3 text-[14px] font-semibold text-[#2b0f1c] transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  Otwórz w Mapach
                </a>
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#2b0f1c] px-5 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#3a1a2a]"
                >
                  Nawiguj tutaj →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Family footer */}
        <footer className="mt-24 border-t border-[#2b0f1c]/10 pt-8 text-[13px] leading-[1.7] text-[#5b3243]/70">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-semibold text-[#2b0f1c]">
                Lody tajskie Zawóz
              </div>
              <div>
                Rodzinny biznes obok{" "}
                <Link href="/pl/" className="underline hover:text-[#e6446e]">
                  Noclegów Jolanty i Adama Lorenc
                </Link>
                . Zawóz 78, 38-610 Zawóz.
              </div>
            </div>
            <div>© {new Date().getFullYear()} · Zapraszamy 🍦</div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  hint,
}: {
  icon: string;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="rounded-[24px] bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur transition-transform hover:-translate-y-1">
      <div className="mb-4 text-3xl">{icon}</div>
      <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c14b6b]">
        {label}
      </div>
      <div className="mt-1.5 text-[18px] font-semibold leading-tight text-[#2b0f1c]">
        {value}
      </div>
      <div className="mt-1 text-[13px] text-[#5b3243]/70">{hint}</div>
    </div>
  );
}

function MenuCard({
  icon,
  iconBg,
  title,
  subtitle,
  intro,
  items,
  footnote,
}: {
  icon: string;
  iconBg: string;
  title: string;
  subtitle: string;
  intro: string;
  items: { name: string; price: string; hint?: string }[];
  footnote?: string;
}) {
  return (
    <div className="flex flex-col rounded-[28px] bg-white/85 p-8 shadow-sm ring-1 ring-black/5 backdrop-blur transition-transform hover:-translate-y-1">
      <div className="flex items-center gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-display text-[26px] leading-tight text-[#2b0f1c]">
            {title}
          </h3>
          <div className="text-[13px] italic text-[#5b3243]/70">{subtitle}</div>
        </div>
      </div>
      <p className="mt-4 text-[15px] leading-[1.6] text-[#5b3243]/90">
        {intro}
      </p>
      <ul className="mt-5 divide-y divide-[#2b0f1c]/10 border-t border-[#2b0f1c]/10">
        {items.map((it) => (
          <li key={it.name} className="flex items-baseline gap-3 py-3">
            <div className="flex-1">
              <div className="text-[15px] font-medium text-[#2b0f1c]">
                {it.name}
              </div>
              {it.hint ? (
                <div className="mt-0.5 text-[12.5px] text-[#5b3243]/70">
                  {it.hint}
                </div>
              ) : null}
            </div>
            <div
              aria-hidden
              className="hidden flex-1 border-b border-dotted border-[#2b0f1c]/20 sm:block"
              style={{ transform: "translateY(-4px)" }}
            />
            <div className="whitespace-nowrap text-[16px] font-bold text-[#e6446e]">
              {it.price}
            </div>
          </li>
        ))}
      </ul>
      {footnote ? (
        <p className="mt-4 text-[13px] italic text-[#5b3243]/75">{footnote}</p>
      ) : null}
    </div>
  );
}

function Flavour({
  emoji,
  name,
  en,
  bg,
}: {
  emoji: string;
  name: string;
  en: string;
  bg: string;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-2xl p-4 ring-1 ring-black/5 transition-transform hover:-translate-y-0.5"
      style={{ backgroundColor: bg }}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/70 text-2xl">
        {emoji}
      </div>
      <div>
        <div className="text-[15px] font-semibold leading-tight text-[#2b0f1c]">
          {name}
        </div>
        <div className="text-[12px] italic text-[#5b3243]/70">{en}</div>
      </div>
    </div>
  );
}
