import type { Locale } from "./site";

export type Translated = Record<Locale, string>;

export type Amenity =
  | "wifi"
  | "tv"
  | "bath"
  | "parking"
  | "kitchen"
  | "heating"
  | "balcony"
  | "garden"
  | "bbq"
  | "family";

export type Room = {
  slug: string;
  type: "room" | "apartment";
  name: Translated;
  occupancy: number;
  size: number;
  bedConfig: Translated;
  description: Translated;
  amenities: Amenity[];
  image: string;
  gallery: string[];
  priceFrom: number;
};

// Prefix helpers keep the data below readable.
const r = (n: 1 | 2 | 3 | 4, file: string) => `/photos/rooms/room-${n}/${file}`;
const a = (n: 1 | 2, file: string) => `/photos/apartments/apartment-${n}/${file}`;
const k = (file: string) => `/photos/kitchenette/${file}`;
const h = (file: string) => `/photos/house/${file}`;

export const rooms: Room[] = [
  {
    slug: "pokoj-1",
    type: "room",
    name: { pl: "Pokój nr 1", en: "Room 1", de: "Zimmer 1" },
    occupancy: 2,
    size: 18,
    bedConfig: {
      pl: "Łóżko małżeńskie 160 × 200 cm",
      en: "Double bed 160 × 200 cm",
      de: "Doppelbett 160 × 200 cm",
    },
    description: {
      pl: "Przytulny dwuosobowy pokój z prywatną łazienką i widokiem na okolicę. Idealny dla par szukających spokoju po dniu pełnym wrażeń w Bieszczadach.",
      en: "A cosy double room with a private bathroom and a view over the surroundings — perfect for couples looking to wind down after a day of Bieszczady adventures.",
      de: "Ein gemütliches Doppelzimmer mit eigenem Bad und Blick auf die Umgebung — ideal für Paare, die nach einem erlebnisreichen Tag in den Bieszczady zur Ruhe kommen möchten.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "garden"],
    image: r(1, "DSC_9001.jpg"),
    gallery: [
      r(1, "DSC_9001.jpg"),
      r(1, "DSC_9003.jpg"),
      r(1, "DSC_9006.jpg"),
      r(1, "DSC_9009.jpg"),
    ],
    priceFrom: 220,
  },
  {
    slug: "pokoj-2",
    type: "room",
    name: { pl: "Pokój nr 2", en: "Room 2", de: "Zimmer 2" },
    occupancy: 2,
    size: 20,
    bedConfig: {
      pl: "Łóżko małżeńskie lub dwa łóżka pojedyncze",
      en: "Double bed or two single beds",
      de: "Doppelbett oder zwei Einzelbetten",
    },
    description: {
      pl: "Jasny pokój z prywatną łazienką i dużą przestrzenią do wypoczynku. Świetna baza wypadowa nad Jezioro Solińskie i w bieszczadzkie góry.",
      en: "A bright room with a private bathroom and plenty of space to relax — a great base for exploring Lake Solina and the Bieszczady mountains.",
      de: "Ein helles Zimmer mit eigenem Bad und viel Platz zum Entspannen — perfekter Ausgangspunkt für den Solina-See und die Bieszczady-Berge.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "kitchen"],
    image: r(2, "DSC_8987.jpg"),
    gallery: [
      r(2, "DSC_8987.jpg"),
      r(2, "DSC_8991.jpg"),
      r(2, "DSC_8993.jpg"),
      r(2, "DSC_8998.jpg"),
    ],
    priceFrom: 240,
  },
  {
    slug: "pokoj-3",
    type: "room",
    name: { pl: "Pokój nr 3", en: "Room 3", de: "Zimmer 3" },
    occupancy: 3,
    size: 22,
    bedConfig: {
      pl: "Łóżko małżeńskie + łóżko pojedyncze",
      en: "Double bed + single bed",
      de: "Doppelbett + Einzelbett",
    },
    description: {
      pl: "Stylowy pokój dla trzech osób z prywatną łazienką. Poranna kawa smakuje tu wyjątkowo, a wieczorem cisza Bieszczadów kołysze do snu.",
      en: "A stylish triple room with a private bathroom. Morning coffee tastes better here, and evenings are lulled by the Bieszczady silence.",
      de: "Stilvolles Dreibettzimmer mit eigenem Bad. Der Morgenkaffee schmeckt hier besser, und abends wiegt die Stille der Bieszczady in den Schlaf.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "garden"],
    image: r(3, "DSC_8951.jpg"),
    gallery: [
      r(3, "DSC_8951.jpg"),
      r(3, "DSC_8956.jpg"),
      r(3, "DSC_8957.jpg"),
      r(3, "DSC_8961.jpg"),
    ],
    priceFrom: 260,
  },
  {
    slug: "pokoj-4",
    type: "room",
    name: { pl: "Pokój nr 4", en: "Room 4", de: "Zimmer 4" },
    occupancy: 4,
    size: 26,
    bedConfig: {
      pl: "Łóżko małżeńskie + dwa pojedyncze",
      en: "Double bed + two single beds",
      de: "Doppelbett + zwei Einzelbetten",
    },
    description: {
      pl: "Przestronny pokój rodzinny z prywatną łazienką. Wygodny dla rodziców z dziećmi lub czworga przyjaciół podróżujących razem.",
      en: "A spacious family room with a private bathroom — comfortable for parents with kids or four friends travelling together.",
      de: "Geräumiges Familienzimmer mit eigenem Bad — bequem für Familien oder vier Freunde auf gemeinsamer Reise.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "family", "garden"],
    image: r(4, "DSC_8940.jpg"),
    gallery: [
      r(4, "DSC_8940.jpg"),
      r(4, "DSC_8941.jpg"),
      r(4, "DSC_8943.jpg"),
      r(4, "DSC_8948.jpg"),
    ],
    priceFrom: 320,
  },
  {
    slug: "apartament-1",
    type: "apartment",
    name: { pl: "Apartament nr 1", en: "Apartment 1", de: "Apartment 1" },
    occupancy: 4,
    size: 45,
    bedConfig: {
      pl: "Sypialnia + salon z aneksem kuchennym · rozkładana sofa",
      en: "Bedroom + living room with kitchenette · sofa bed",
      de: "Schlafzimmer + Wohnzimmer mit Küchenzeile · Schlafsofa",
    },
    description: {
      pl: "Komfortowy apartament z pełnym aneksem kuchennym, przestronnym salonem i osobną sypialnią. Idealny dla par i małych rodzin szukających własnej przestrzeni w sercu Bieszczadów.",
      en: "A comfortable apartment with a fully equipped kitchenette, a spacious living area and a separate bedroom — ideal for couples and small families looking for their own space in the heart of the Bieszczady mountains.",
      de: "Komfortables Apartment mit voll ausgestatteter Küchenzeile, geräumigem Wohnbereich und separatem Schlafzimmer — ideal für Paare und kleine Familien, die im Herzen der Bieszczady ihren eigenen Raum suchen.",
    },
    amenities: [
      "bath",
      "wifi",
      "tv",
      "kitchen",
      "heating",
      "parking",
      "garden",
      "bbq",
      "family",
    ],
    image: a(1, "DSC_8913.jpg"),
    gallery: [
      a(1, "DSC_8913.jpg"),
      a(1, "DSC_8916.jpg"),
      a(1, "DSC_8918.jpg"),
      a(1, "DSC_8922.jpg"),
      a(1, "DSC_8927.jpg"),
      a(1, "DSC_8932.jpg"),
      a(1, "DSC_8933.jpg"),
    ],
    priceFrom: 420,
  },
  {
    slug: "apartament-2",
    type: "apartment",
    name: { pl: "Apartament nr 2", en: "Apartment 2", de: "Apartment 2" },
    occupancy: 6,
    size: 55,
    bedConfig: {
      pl: "2 sypialnie · salon z aneksem kuchennym · rozkładana sofa",
      en: "2 bedrooms · living room with kitchenette · sofa bed",
      de: "2 Schlafzimmer · Wohnzimmer mit Küchenzeile · Schlafsofa",
    },
    description: {
      pl: "Nasz największy apartament dla rodzin i dłuższych pobytów. Dwie sypialnie, przestronny salon z aneksem i prywatna łazienka dają poczucie własnego domu w bieszczadzkiej ciszy.",
      en: "Our largest apartment for families and longer stays. Two bedrooms, a spacious living area with a kitchenette and a private bathroom give you a home-away-from-home in the quiet of the Bieszczady.",
      de: "Unser größtes Apartment für Familien und längere Aufenthalte. Zwei Schlafzimmer, ein großzügiger Wohnbereich mit Küchenzeile und ein eigenes Bad — ein Zuhause auf Zeit in der Stille der Bieszczady.",
    },
    amenities: [
      "bath",
      "wifi",
      "tv",
      "kitchen",
      "heating",
      "parking",
      "balcony",
      "garden",
      "bbq",
      "family",
    ],
    image: a(2, "DSC_9040.jpg"),
    gallery: [
      a(2, "DSC_9040.jpg"),
      a(2, "DSC_9042.jpg"),
      a(2, "DSC_9045.jpg"),
      a(2, "DSC_9048.jpg"),
      a(2, "DSC_9050.jpg"),
      a(2, "DSC_9056.jpg"),
      a(2, "DSC_9067.jpg"),
      a(2, "DSC_9070.jpg"),
    ],
    priceFrom: 520,
  },
];

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

export type Attraction = {
  slug: string;
  title: Translated;
  summary: Translated;
  distance: Translated;
  image: string;
  tag: Translated;
};

export const attractions: Attraction[] = [
  {
    slug: "jezioro-solinskie",
    title: {
      pl: "Jezioro Solińskie",
      en: "Lake Solina",
      de: "Solina-See",
    },
    summary: {
      pl: "Największy zbiornik wodny w Polsce. Plażowanie, rejsy statkiem, kajaki, żaglówki i romantyczne zachody słońca nad wodą.",
      en: "Poland's largest reservoir. Beaches, boat cruises, kayaking, sailing and unforgettable sunsets over the water.",
      de: "Polens größtes Stausee. Strände, Schiffsfahrten, Kajak, Segeln und traumhafte Sonnenuntergänge.",
    },
    distance: { pl: "5 min spacerem", en: "5 min walk", de: "5 Min. zu Fuß" },
    image: unsplash("photo-1500530855697-b586d89ba3ee"),
    tag: { pl: "Woda", en: "Water", de: "Wasser" },
  },
  {
    slug: "zapora-solina",
    title: {
      pl: "Zapora w Solinie",
      en: "Solina Dam",
      de: "Solina-Staudamm",
    },
    summary: {
      pl: "Najwyższa zapora wodna w Polsce — 82 metry imponującej inżynierii i punkt widokowy na całe jezioro.",
      en: "Poland's tallest dam — 82 metres of impressive engineering and a viewpoint over the entire lake.",
      de: "Polens höchster Staudamm — 82 Meter beeindruckende Ingenieurskunst und Aussichtspunkt über den See.",
    },
    distance: { pl: "15 min autem", en: "15 min by car", de: "15 Min. mit dem Auto" },
    image: unsplash("photo-1518609878373-06d740f60d8b"),
    tag: { pl: "Atrakcja", en: "Sightseeing", de: "Sehenswert" },
  },
  {
    slug: "szlaki-bieszczadzkie",
    title: {
      pl: "Szlaki Bieszczadzkie",
      en: "Bieszczady Hiking Trails",
      de: "Wanderwege Bieszczady",
    },
    summary: {
      pl: "Połonina Wetlińska, Caryńska, Tarnica — najsłynniejsze szczyty Bieszczadów w zasięgu jednodniowej wyprawy.",
      en: "Połonina Wetlińska, Caryńska, Tarnica — the most iconic Bieszczady peaks within a day-trip's reach.",
      de: "Połonina Wetlińska, Caryńska, Tarnica — die berühmtesten Gipfel der Bieszczady als Tagesausflug.",
    },
    distance: { pl: "30–60 min autem", en: "30–60 min by car", de: "30–60 Min. mit dem Auto" },
    image: unsplash("photo-1464822759023-fed622ff2c3b"),
    tag: { pl: "Góry", en: "Mountains", de: "Berge" },
  },
  {
    slug: "rowery",
    title: {
      pl: "Trasy rowerowe",
      en: "Cycling Routes",
      de: "Radwege",
    },
    summary: {
      pl: "Pętla wokół jeziora, leśne single tracki i widokowe podjazdy dla każdego poziomu zaawansowania.",
      en: "A loop around the lake, forest singletracks and scenic climbs for every level of rider.",
      de: "Rundweg um den See, Waldsingletracks und Aussichtsanstiege für jedes Niveau.",
    },
    distance: { pl: "Start z parkingu", en: "Starts at our parking", de: "Start am Parkplatz" },
    image: unsplash("photo-1518131672697-613becd4fab5"),
    tag: { pl: "Aktywnie", en: "Active", de: "Aktiv" },
  },
  {
    slug: "kajaki",
    title: {
      pl: "Kajaki i SUP",
      en: "Kayaks & SUP",
      de: "Kajak & SUP",
    },
    summary: {
      pl: "Wypożyczalnie w Zawozie — wypłyń o świcie na zatoki, w których słychać tylko śpiew ptaków.",
      en: "Rentals in Zawóz — paddle out at dawn into quiet coves where only birdsong breaks the silence.",
      de: "Verleih in Zawóz — paddle bei Sonnenaufgang in stille Buchten, in denen nur Vogelstimmen zu hören sind.",
    },
    distance: { pl: "5 min spacerem", en: "5 min walk", de: "5 Min. zu Fuß" },
    image: unsplash("photo-1531722569936-825d3dd91b15"),
    tag: { pl: "Woda", en: "Water", de: "Wasser" },
  },
  {
    slug: "wedkarstwo",
    title: {
      pl: "Wędkarstwo",
      en: "Fishing",
      de: "Angeln",
    },
    summary: {
      pl: "Solińskie sumy, sandacze i szczupaki — łowisko docenione przez wędkarzy z całej Polski.",
      en: "Solina catfish, zander and pike — a fishery prized by anglers from all over Poland.",
      de: "Solina-Welse, Zander und Hechte — ein bei Anglern aus ganz Polen geschätztes Revier.",
    },
    distance: { pl: "Nad jeziorem", en: "Lakeside", de: "Am See" },
    image: unsplash("photo-1445052693974-31f6cb37e0ae"),
    tag: { pl: "Hobby", en: "Hobby", de: "Hobby" },
  },
  {
    slug: "konie",
    title: {
      pl: "Jazda konna",
      en: "Horse Riding",
      de: "Reiten",
    },
    summary: {
      pl: "Stadniny huculskie w okolicy oferują przejażdżki dla początkujących i dłuższe wyprawy w góry.",
      en: "Local Hutsul stud farms offer rides for beginners and longer mountain expeditions.",
      de: "Huzulen-Gestüte in der Umgebung bieten Ausritte für Anfänger und längere Touren in die Berge.",
    },
    distance: { pl: "10–20 min autem", en: "10–20 min by car", de: "10–20 Min. mit dem Auto" },
    image: unsplash("photo-1553284965-83fd3e82fa5a"),
    tag: { pl: "Natura", en: "Nature", de: "Natur" },
  },
  {
    slug: "widoki",
    title: {
      pl: "Punkty widokowe",
      en: "Scenic Viewpoints",
      de: "Aussichtspunkte",
    },
    summary: {
      pl: "Korona Solińska, Jawor, Markowska — miejsca, w których złapiesz najlepsze zdjęcia z wakacji.",
      en: "Korona Solińska, Jawor, Markowska — spots that deliver your best holiday photos.",
      de: "Korona Solińska, Jawor, Markowska — Plätze für die schönsten Urlaubsfotos.",
    },
    distance: { pl: "10–40 min autem", en: "10–40 min by car", de: "10–40 Min. mit dem Auto" },
    image: unsplash("photo-1483728642387-6c3bdd6c93e5"),
    tag: { pl: "Widoki", en: "Views", de: "Aussicht" },
  },
  {
    slug: "restauracje",
    title: {
      pl: "Lokalne restauracje",
      en: "Local Restaurants",
      de: "Lokale Restaurants",
    },
    summary: {
      pl: "Karpackie pierogi, ryby z grilla nad jeziorem i kuchnia łemkowska — chętnie polecimy nasze ulubione miejsca.",
      en: "Carpathian dumplings, lakeside grilled fish and Lemko cuisine — we'll happily share our favourite spots.",
      de: "Karpaten-Pierogi, gegrillter Fisch am See und lemkische Küche — wir empfehlen gern unsere Lieblingsorte.",
    },
    distance: { pl: "5–10 min", en: "5–10 min", de: "5–10 Min." },
    image: unsplash("photo-1414235077428-338989a2e8c0"),
    tag: { pl: "Smaki", en: "Food", de: "Kulinarisches" },
  },
];

export type Tier = {
  id: string;
  name: Translated;
  highlight?: boolean;
  description: Translated;
  priceFrom: number;
  unit: Translated;
  features: Translated[];
};

export const pricingTiers: Tier[] = [
  {
    id: "room",
    name: { pl: "Pokój gościnny", en: "Guest Room", de: "Gästezimmer" },
    description: {
      pl: "Od 220 PLN / noc — cztery pokoje 2-, 3- i 4-osobowe. Cena zależy od pokoju, sezonu i liczby gości.",
      en: "From 220 PLN / night — four rooms for 2, 3 or 4 guests. Final price depends on the room, season and number of guests.",
      de: "Ab 220 PLN / Nacht — vier Zimmer für 2, 3 oder 4 Gäste. Endpreis abhängig von Zimmer, Saison und Gästezahl.",
    },
    priceFrom: 220,
    unit: { pl: "PLN / noc", en: "PLN / night", de: "PLN / Nacht" },
    features: [
      { pl: "Prywatna łazienka", en: "Private bathroom", de: "Eigenes Bad" },
      { pl: "Wi-Fi i TV", en: "Wi-Fi & TV", de: "WLAN & TV" },
      { pl: "Bezpłatny parking", en: "Free parking", de: "Kostenloser Parkplatz" },
      {
        pl: "Wspólny aneks kuchenny",
        en: "Shared kitchenette",
        de: "Gemeinschaftsküche",
      },
    ],
  },
  {
    id: "apartment",
    name: { pl: "Apartamenty", en: "Apartments", de: "Apartments" },
    highlight: true,
    description: {
      pl: "Od 420 PLN / noc — dwa apartamenty z własną kuchnią. Idealne dla rodzin i grup do 6 osób. Minimalny pobyt w sezonie: 3 noce.",
      en: "From 420 PLN / night — two apartments with their own kitchen. Perfect for families and groups of up to 6. Minimum stay in season: 3 nights.",
      de: "Ab 420 PLN / Nacht — zwei Apartments mit eigener Küche. Ideal für Familien und Gruppen bis 6 Personen. Mindestaufenthalt in der Saison: 3 Nächte.",
    },
    priceFrom: 420,
    unit: { pl: "PLN / noc", en: "PLN / night", de: "PLN / Nacht" },
    features: [
      {
        pl: "Sypialnia lub dwie + salon",
        en: "One or two bedrooms + living room",
        de: "Ein oder zwei Schlafzimmer + Wohnzimmer",
      },
      {
        pl: "Pełny aneks kuchenny",
        en: "Full kitchenette",
        de: "Voll ausgestattete Küchenzeile",
      },
      { pl: "Ogród i miejsce grillowe", en: "Garden & BBQ", de: "Garten & Grill" },
      { pl: "Idealny dla rodzin", en: "Family friendly", de: "Familienfreundlich" },
    ],
  },
  {
    id: "longstay",
    name: { pl: "Pobyt długoterminowy", en: "Long stay", de: "Langzeitaufenthalt" },
    description: {
      pl: "Indywidualna wycena dla pobytów powyżej 7 nocy oraz w sezonie poza wakacjami.",
      en: "Custom quotation for stays longer than 7 nights or outside the high season.",
      de: "Individuelle Preise für Aufenthalte über 7 Nächte oder außerhalb der Hauptsaison.",
    },
    priceFrom: 0,
    unit: { pl: "indywidualnie", en: "on request", de: "auf Anfrage" },
    features: [
      {
        pl: "Rabat od 7. nocy",
        en: "Discount from the 7th night",
        de: "Rabatt ab der 7. Nacht",
      },
      { pl: "Pakiety rodzinne", en: "Family packages", de: "Familienpakete" },
      {
        pl: "Możliwość rezerwacji całego obiektu",
        en: "Whole property bookings",
        de: "Buchung des gesamten Hauses möglich",
      },
      {
        pl: "Faktura na firmę",
        en: "Business invoice on request",
        de: "Geschäftsrechnung auf Wunsch",
      },
    ],
  },
];

export const seasonalPricing: { label: Translated; range: Translated; note: Translated }[] = [
  {
    label: { pl: "Sezon wysoki", en: "High season", de: "Hauptsaison" },
    range: {
      pl: "29.06 – 31.08 oraz święta",
      en: "29 Jun – 31 Aug, plus public holidays",
      de: "29.06 – 31.08, plus Feiertage",
    },
    note: {
      pl: "Minimalny pobyt: 3 noce.",
      en: "Minimum stay: 3 nights.",
      de: "Mindestaufenthalt: 3 Nächte.",
    },
  },
  {
    label: { pl: "Sezon średni", en: "Mid season", de: "Zwischensaison" },
    range: {
      pl: "01.05 – 28.06 i 01.09 – 31.10",
      en: "1 May – 28 Jun and 1 Sep – 31 Oct",
      de: "01.05 – 28.06 und 01.09 – 31.10",
    },
    note: {
      pl: "Rabat 10 % od 5. nocy.",
      en: "10 % discount from the 5th night.",
      de: "10 % Rabatt ab der 5. Nacht.",
    },
  },
  {
    label: { pl: "Sezon niski", en: "Low season", de: "Nebensaison" },
    range: {
      pl: "Listopad – kwiecień (poza świętami)",
      en: "November – April (excluding holidays)",
      de: "November – April (außer Feiertagen)",
    },
    note: {
      pl: "Najlepsze ceny i cisza zimowych Bieszczadów.",
      en: "Best rates and the quiet of winter Bieszczady.",
      de: "Beste Preise und die Stille der winterlichen Bieszczady.",
    },
  },
];

export type GalleryItem = {
  src: string;
  alt: Translated;
  span?: "tall" | "wide";
  category: "rooms" | "apartment" | "kitchen" | "house" | "aerial";
};

// A curated selection across all real photos, arranged so the masonry stays
// balanced. Uses `tall` for portrait shots and `wide` for landscape drone shots.
export const galleryItems: GalleryItem[] = [
  {
    src: h("DJI_0357.JPG"),
    alt: { pl: "Widok z lotu ptaka na dom", en: "Aerial view of the house", de: "Luftaufnahme des Hauses" },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(1, "DSC_8913.jpg"),
    alt: { pl: "Salon apartamentu nr 1", en: "Apartment 1 · living room", de: "Apartment 1 · Wohnzimmer" },
    span: "tall",
    category: "apartment",
  },
  {
    src: r(1, "DSC_9001.jpg"),
    alt: { pl: "Pokój nr 1", en: "Room 1", de: "Zimmer 1" },
    category: "rooms",
  },
  {
    src: k("DSC_9020.jpg"),
    alt: { pl: "Wspólny aneks kuchenny", en: "Shared kitchenette", de: "Gemeinschaftsküche" },
    category: "kitchen",
  },
  {
    src: h("DSC_9082.jpg"),
    alt: { pl: "Nasz dom", en: "Our house", de: "Unser Haus" },
    span: "wide",
    category: "house",
  },
  {
    src: a(2, "DSC_9040.jpg"),
    alt: { pl: "Apartament nr 2", en: "Apartment 2", de: "Apartment 2" },
    category: "apartment",
  },
  {
    src: r(2, "DSC_8987.jpg"),
    alt: { pl: "Pokój nr 2", en: "Room 2", de: "Zimmer 2" },
    span: "tall",
    category: "rooms",
  },
  {
    src: h("DJI_0368.JPG"),
    alt: { pl: "Zawóz z lotu ptaka", en: "Zawóz from above", de: "Zawóz aus der Luft" },
    category: "aerial",
  },
  {
    src: a(2, "DSC_9045.jpg"),
    alt: { pl: "Sypialnia apartamentu nr 2", en: "Apartment 2 · bedroom", de: "Apartment 2 · Schlafzimmer" },
    span: "wide",
    category: "apartment",
  },
  {
    src: r(3, "DSC_8951.jpg"),
    alt: { pl: "Pokój nr 3", en: "Room 3", de: "Zimmer 3" },
    category: "rooms",
  },
  {
    src: r(4, "DSC_8940.jpg"),
    alt: { pl: "Pokój nr 4 · rodzinny", en: "Room 4 · family", de: "Zimmer 4 · Familie" },
    category: "rooms",
  },
  {
    src: k("DSC_9022.jpg"),
    alt: { pl: "Aneks kuchenny", en: "Kitchenette", de: "Küchenzeile" },
    span: "tall",
    category: "kitchen",
  },
  {
    src: h("DJI_0376.JPG"),
    alt: { pl: "Bieszczady z lotu ptaka", en: "Bieszczady from above", de: "Bieszczady aus der Luft" },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(1, "DSC_8918.jpg"),
    alt: { pl: "Apartament nr 1 · szczegóły", en: "Apartment 1 · details", de: "Apartment 1 · Details" },
    category: "apartment",
  },
  {
    src: h("DSC_9086.jpg"),
    alt: { pl: "Fasada domu", en: "House exterior", de: "Hausfassade" },
    category: "house",
  },
  {
    src: h("DJI_0391.JPG"),
    alt: { pl: "Dom w otoczeniu natury", en: "House amid nature", de: "Haus inmitten der Natur" },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(2, "DSC_9067.jpg"),
    alt: { pl: "Apartament nr 2 · kuchnia", en: "Apartment 2 · kitchen", de: "Apartment 2 · Küche" },
    category: "apartment",
  },
  {
    src: k("DSC_9026.jpg"),
    alt: { pl: "Miejsce na wspólne śniadania", en: "Space for shared breakfasts", de: "Bereich für gemeinsame Frühstücke" },
    category: "kitchen",
  },
  {
    src: h("DSC_9097.jpg"),
    alt: { pl: "Wieczór wokół domu", en: "Evening around the house", de: "Abend rund ums Haus" },
    span: "wide",
    category: "house",
  },
  {
    src: r(1, "DSC_9006.jpg"),
    alt: { pl: "Pokój nr 1 · szczegóły", en: "Room 1 · details", de: "Zimmer 1 · Details" },
    category: "rooms",
  },
];

export type Review = {
  author: string;
  country: "pl" | "de" | "en";
  rating: number;
  text: Translated;
};

export const reviews: Review[] = [
  {
    author: "Anna & Marek",
    country: "pl",
    rating: 5,
    text: {
      pl: "Cudowne miejsce, serdeczni gospodarze, czyste pokoje i bajeczne widoki. Wracamy w przyszłym roku!",
      en: "A wonderful place — warm hosts, spotless rooms and breathtaking views. We are coming back next year!",
      de: "Ein wunderbarer Ort — herzliche Gastgeber, saubere Zimmer und traumhafte Aussicht. Wir kommen nächstes Jahr wieder!",
    },
  },
  {
    author: "Familie Becker",
    country: "de",
    rating: 5,
    text: {
      pl: "Idealne miejsce dla rodzin. Apartament był przestronny, a dzieci uwielbiały ogród.",
      en: "Perfect for families. The apartment was spacious and our kids loved the garden.",
      de: "Perfekt für Familien. Das Apartment war geräumig, und unsere Kinder liebten den Garten.",
    },
  },
  {
    author: "Sarah & James",
    country: "en",
    rating: 5,
    text: {
      pl: "Najlepsza baza na zwiedzanie Bieszczadów. Jezioro w zasięgu spaceru, kawa rano na balkonie — magia.",
      en: "The best base for exploring Bieszczady. Lake within a walk, morning coffee on the balcony — pure magic.",
      de: "Die beste Basis, um die Bieszczady zu entdecken. See zu Fuß erreichbar, Morgenkaffee auf dem Balkon — magisch.",
    },
  },
];
