import type { Locale } from "./site";
import { asset } from "./asset";

export type Translated = Record<Locale, string>;

export type Amenity =
  | "wifi"
  | "tv"
  | "bath"
  | "parking"
  | "kitchen"
  | "privateKitchen"
  | "heating"
  | "ac"
  | "balcony"
  | "garden"
  | "bbq"
  | "family"
  | "hairDryer"
  | "iron";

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

// Prefix helpers keep the data below readable. asset() prepends the deploy
// basePath (empty in dev, "/noclegi-lorenc" on GitHub Pages).
const r = (n: 1 | 2 | 3 | 4, file: string) =>
  asset(`/photos/rooms/room-${n}/${file}`);
const a = (n: 1 | 2, file: string) =>
  asset(`/photos/apartments/apartment-${n}/${file}`);
const k = (file: string) => asset(`/photos/kitchenette/${file}`);
const h = (file: string) => asset(`/photos/house/${file}`);

export const rooms: Room[] = [
  {
    slug: "pokoj-1",
    type: "room",
    name: { pl: "Pokój nr 1", en: "Room 1", de: "Zimmer 1" },
    occupancy: 3,
    size: 15,
    bedConfig: {
      pl: "Łóżko małżeńskie + łóżko pojedyncze",
      en: "Double bed + single bed",
      de: "Doppelbett + Einzelbett",
    },
    description: {
      pl: "Przytulny pokój trzyosobowy z dwoma łóżkami i prywatną łazienką.",
      en: "A cosy triple room with two beds and a private bathroom.",
      de: "Gemütliches Dreibettzimmer mit zwei Betten und eigenem Bad.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "garden", "bbq"],
    image: r(1, "DSC_9001.jpg"),
    gallery: [
      r(1, "DSC_9001.jpg"),
      r(1, "DSC_9003.jpg"),
      r(1, "DSC_9006.jpg"),
      r(1, "DSC_9009.jpg"),
    ],
    priceFrom: 80,
  },
  {
    slug: "pokoj-2",
    type: "room",
    name: { pl: "Pokój nr 2", en: "Room 2", de: "Zimmer 2" },
    occupancy: 3,
    size: 15,
    bedConfig: {
      pl: "Łóżko małżeńskie + łóżko pojedyncze",
      en: "Double bed + single bed",
      de: "Doppelbett + Einzelbett",
    },
    description: {
      pl: "Pokój trzyosobowy z dwoma łóżkami, balkonem i prywatną łazienką.",
      en: "A triple room with two beds, a balcony and a private bathroom.",
      de: "Dreibettzimmer mit zwei Betten, Balkon und eigenem Bad.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "balcony", "bbq"],
    image: r(2, "DSC_8987.jpg"),
    gallery: [
      r(2, "DSC_8987.jpg"),
      r(2, "DSC_8991.jpg"),
      r(2, "DSC_8993.jpg"),
      r(2, "DSC_8998.jpg"),
    ],
    priceFrom: 80,
  },
  {
    slug: "pokoj-3",
    type: "room",
    name: { pl: "Pokój nr 3", en: "Room 3", de: "Zimmer 3" },
    occupancy: 2,
    size: 18,
    bedConfig: {
      pl: "Łóżko małżeńskie + mała rozkładana sofa",
      en: "Double bed + small sofa bed",
      de: "Doppelbett + kleines Schlafsofa",
    },
    description: {
      pl: "Komfortowy pokój z balkonem i prywatną łazienką. Idealny dla pary z dzieckiem.",
      en: "A comfortable room with a balcony and a private bathroom — ideal for a couple with a child.",
      de: "Komfortables Zimmer mit Balkon und eigenem Bad — ideal für ein Paar mit Kind.",
    },
    amenities: [
      "bath",
      "wifi",
      "tv",
      "heating",
      "parking",
      "balcony",
      "bbq",
    ],
    image: r(3, "DSC_8951.jpg"),
    gallery: [
      r(3, "DSC_8951.jpg"),
      r(3, "DSC_8956.jpg"),
      r(3, "DSC_8957.jpg"),
      r(3, "DSC_8961.jpg"),
    ],
    priceFrom: 80,
  },
  {
    slug: "pokoj-4",
    type: "room",
    name: { pl: "Pokój nr 4", en: "Room 4", de: "Zimmer 4" },
    occupancy: 2,
    size: 15,
    bedConfig: {
      pl: "Łóżko małżeńskie + mała rozkładana sofa",
      en: "Double bed + small sofa bed",
      de: "Doppelbett + kleines Schlafsofa",
    },
    description: {
      pl: "Wygodny pokój dla pary z prywatną łazienką, lub dla małżeństwa z dzieckiem.",
      en: "A comfortable double room with a private bathroom — also suitable for a couple travelling with a small child.",
      de: "Gemütliches Doppelzimmer mit eigenem Bad — auch für ein Paar mit Kleinkind geeignet.",
    },
    amenities: ["bath", "wifi", "tv", "heating", "parking", "garden", "bbq"],
    image: r(4, "DSC_8940.jpg"),
    gallery: [
      r(4, "DSC_8940.jpg"),
      r(4, "DSC_8941.jpg"),
      r(4, "DSC_8943.jpg"),
      r(4, "DSC_8948.jpg"),
    ],
    priceFrom: 80,
  },
  {
    slug: "apartament-1",
    type: "apartment",
    name: {
      pl: "Apartament mniejszy",
      en: "Smaller Apartment",
      de: "Kleineres Apartment",
    },
    occupancy: 4,
    size: 30,
    bedConfig: {
      pl: "Sypialnia: łóżko małżeńskie · Salon: rozkładany narożnik",
      en: "Bedroom: double bed · Living room: corner sofa bed",
      de: "Schlafzimmer: Doppelbett · Wohnzimmer: Eck-Schlafsofa",
    },
    description: {
      pl: "Komfortowy apartament z osobną sypialnią z łazienką, salonem oraz w pełni wyposażonym aneksem kuchennym.",
      en: "A comfortable apartment with a separate bedroom with its own bathroom, a living room and a fully equipped kitchenette.",
      de: "Komfortables Apartment mit separatem Schlafzimmer mit eigenem Bad, Wohnzimmer und voll ausgestatteter Küchenzeile.",
    },
    amenities: [
      "bath",
      "wifi",
      "tv",
      "privateKitchen",
      "heating",
      "ac",
      "parking",
      "garden",
      "bbq",
      "hairDryer",
      "iron",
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
    priceFrom: 125,
  },
  {
    slug: "apartament-2",
    type: "apartment",
    name: {
      pl: "Apartament większy",
      en: "Larger Apartment",
      de: "Größeres Apartment",
    },
    occupancy: 6,
    size: 55,
    bedConfig: {
      pl: "Sypialnia 1: łóżko małżeńskie · Sypialnia 2: 2 łóżka pojedyncze · Salon: rozkładany narożnik",
      en: "Bedroom 1: double bed · Bedroom 2: 2 single beds · Living room: corner sofa bed",
      de: "Schlafzimmer 1: Doppelbett · Schlafzimmer 2: 2 Einzelbetten · Wohnzimmer: Eck-Schlafsofa",
    },
    description: {
      pl: "Apartament z dwiema osobnymi sypialniami, salonem z kuchnią oraz łazienką — idealny dla grupy przyjaciół i rodzin.",
      en: "An apartment with two separate bedrooms, a living room with kitchen and a bathroom — ideal for groups of friends and families.",
      de: "Apartment mit zwei separaten Schlafzimmern, Wohnzimmer mit Küche und Bad — ideal für Freundesgruppen und Familien.",
    },
    amenities: [
      "bath",
      "wifi",
      "tv",
      "privateKitchen",
      "heating",
      "ac",
      "parking",
      "balcony",
      "garden",
      "bbq",
      "hairDryer",
      "iron",
    ],
    image: a(2, "DSC_9040.jpg"),
    gallery: [
      a(2, "DSC_9040.jpg"),
      a(2, "DSC_9042.jpg"),
      a(2, "DSC_9045.jpg"),
      a(2, "DSC_9029.jpg"),
      a(2, "DSC_9035.jpg"),
      a(2, "DSC_9056.jpg"),
      a(2, "DSC_9067.jpg"),
      a(2, "DSC_9070.jpg"),
    ],
    priceFrom: 125,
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
      pl: "Największy sztuczny zbiornik wodny w Polsce. Plażowanie, rowerki wodne, żaglówki i odkrywanie dzikich zatoczek. Wszystko to na wyciągnięcie ręki.",
      en: "Poland's largest reservoir. Beaches, boat cruises, kayaking, sailing and unforgettable sunsets over the water.",
      de: "Polens größtes Stausee. Strände, Schiffsfahrten, Kajak, Segeln und traumhafte Sonnenuntergänge.",
    },
    distance: { pl: "5 min spacerem", en: "5 min walk", de: "5 Min. zu Fuß" },
    image: h("DJI_0357.JPG"),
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
      pl: "Największa zapora w Polsce wraz z koleją gondolową, z której rozciąga się piękny widok na Jezioro Solińskie.",
      en: "Poland's largest dam with a gondola lift offering a stunning view over Lake Solina.",
      de: "Polens größter Staudamm mit einer Gondelbahn, die einen atemberaubenden Blick auf den Solina-See bietet.",
    },
    distance: {
      pl: "30 min autem",
      en: "30 min by car",
      de: "30 Min. mit dem Auto",
    },
    image: "/photos/attractions/zapora.jpg",
    tag: { pl: "Atrakcja", en: "Sightseeing", de: "Sehenswert" },
  },
  {
    slug: "szlaki-bieszczadzkie",
    title: {
      pl: "Bieszczadzkie szlaki",
      en: "Bieszczady Hiking Trails",
      de: "Wanderwege Bieszczady",
    },
    summary: {
      pl: "Połonina Wetlińska, Caryńska, Tarnica — najsłynniejsze szczyty Bieszczadów w zasięgu jednodniowej wyprawy.",
      en: "Połonina Wetlińska, Caryńska, Tarnica — the most iconic Bieszczady peaks within a day-trip's reach.",
      de: "Połonina Wetlińska, Caryńska, Tarnica — die berühmtesten Gipfel der Bieszczady als Tagesausflug.",
    },
    distance: {
      pl: "30–60 min autem",
      en: "30–60 min by car",
      de: "30–60 Min. mit dem Auto",
    },
    image: "/photos/attractions/szlaki.jpg",
    tag: { pl: "Góry", en: "Mountains", de: "Berge" },
  },
  {
    slug: "wedkarstwo",
    title: {
      pl: "Wędkarstwo",
      en: "Fishing",
      de: "Angeln",
    },
    summary: {
      pl: "Prawdziwy raj dla pasjonatów wędkarstwa. Solińskie wody od lat przyciągają wędkarzy z całej Polski.",
      en: "A true paradise for fishing enthusiasts. The waters of Solina have been drawing anglers from all over Poland for years.",
      de: "Ein wahres Paradies für Angelfreunde. Die Gewässer von Solina ziehen seit Jahren Angler aus ganz Polen an.",
    },
    distance: { pl: "Nad jeziorem", en: "Lakeside", de: "Am See" },
    image: "/photos/attractions/wedkowanie.jpg",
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
      pl: "W okolicy oferowane są usługi jeździeckie zarówno dla dzieci, jak i dorosłych.",
      en: "Horse-riding services in the area are available for both children and adults.",
      de: "In der Umgebung werden Reitangebote für Kinder und Erwachsene angeboten.",
    },
    distance: {
      pl: "5 min pieszo",
      en: "5 min walk",
      de: "5 Min. zu Fuß",
    },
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
      pl: "Holica, Korbania, Jeleniowate — kultowe punkty widokowe z niezapomnianym krajobrazem.",
      en: "Holica, Korbania, Jeleniowate — iconic viewpoints with unforgettable scenery.",
      de: "Holica, Korbania, Jeleniowate — kultige Aussichtspunkte mit unvergesslicher Landschaft.",
    },
    distance: {
      pl: "10–40 min autem",
      en: "10–40 min by car",
      de: "10–40 Min. mit dem Auto",
    },
    image: "/photos/attractions/widokowe.jpg",
    tag: { pl: "Widoki", en: "Views", de: "Aussicht" },
  },
  {
    slug: "restauracje",
    title: {
      pl: "Lokalne karczmy",
      en: "Local Inns",
      de: "Lokale Wirtshäuser",
    },
    summary: {
      pl: "Świeży pstrąg, proziaki i fuczki. Tradycyjne bieszczadzkie smaki, których trzeba spróbować podczas pobytu.",
      en: "Fresh trout, proziaki and fuczki. Traditional Bieszczady flavours you have to try during your stay.",
      de: "Frische Forelle, Proziaki und Fuczki. Traditionelle Bieszczady-Spezialitäten, die man während des Aufenthalts probieren muss.",
    },
    distance: { pl: "5–10 min", en: "5–10 min", de: "5–10 Min." },
    image: "/photos/attractions/pstrag.jpeg",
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
      pl: "Cztery pokoje 2- i 3-osobowe z prywatną łazienką.",
      en: "Four rooms for 2 or 3 guests, each with a private bathroom.",
      de: "Vier Zimmer für 2 oder 3 Gäste, jeweils mit eigenem Bad.",
    },
    priceFrom: 80,
    unit: {
      pl: "PLN / osoba / noc",
      en: "PLN / person / night",
      de: "PLN / Person / Nacht",
    },
    features: [
      { pl: "Prywatna łazienka", en: "Private bathroom", de: "Eigenes Bad" },
      { pl: "Wi-Fi i TV", en: "Wi-Fi & TV", de: "WLAN & TV" },
      {
        pl: "Bezpłatny parking",
        en: "Free parking",
        de: "Kostenloser Parkplatz",
      },
      {
        pl: "Wspólny aneks kuchenny",
        en: "Shared kitchenette",
        de: "Gemeinschaftsküche",
      },
    ],
  },
  {
    id: "apartment-small",
    name: {
      pl: "Apartament mniejszy",
      en: "Smaller Apartment",
      de: "Kleineres Apartment",
    },
    description: {
      pl: "Dla 2–4 osób. Osobna sypialnia z łazienką, salon z rozkładaną sofą i w pełni wyposażony aneks kuchenny.",
      en: "For 2–4 guests. Separate bedroom with a bathroom, living room with a sofa bed and a fully equipped kitchenette.",
      de: "Für 2–4 Gäste. Separates Schlafzimmer mit Bad, Wohnzimmer mit Schlafsofa und voll ausgestattete Küchenzeile.",
    },
    priceFrom: 125,
    unit: {
      pl: "PLN / osoba / noc",
      en: "PLN / person / night",
      de: "PLN / Person / Nacht",
    },
    features: [
      {
        pl: "Sypialnia z łazienką + salon",
        en: "Bedroom with bathroom + living room",
        de: "Schlafzimmer mit Bad + Wohnzimmer",
      },
      {
        pl: "Pełny aneks kuchenny",
        en: "Full kitchenette",
        de: "Voll ausgestattete Küchenzeile",
      },
      {
        pl: "Ogród i miejsce grillowe",
        en: "Garden & BBQ",
        de: "Garten & Grill",
      },
      {
        pl: "Idealny dla rodzin",
        en: "Family friendly",
        de: "Familienfreundlich",
      },
    ],
  },
  {
    id: "apartment-large",
    name: {
      pl: "Apartament większy",
      en: "Larger Apartment",
      de: "Größeres Apartment",
    },
    highlight: true,
    description: {
      pl: "Dla 4–6 osób. Dwie sypialnie, przestronny salon z aneksem kuchennym i prywatna łazienka.",
      en: "For 4–6 guests. Two bedrooms, a spacious living room with kitchenette and a private bathroom.",
      de: "Für 4–6 Gäste. Zwei Schlafzimmer, geräumiges Wohnzimmer mit Küchenzeile und eigenes Bad.",
    },
    priceFrom: 125,
    unit: {
      pl: "PLN / osoba / noc",
      en: "PLN / person / night",
      de: "PLN / Person / Nacht",
    },
    features: [
      {
        pl: "Dwie sypialnie + salon",
        en: "Two bedrooms + living room",
        de: "Zwei Schlafzimmer + Wohnzimmer",
      },
      {
        pl: "Pełny aneks kuchenny",
        en: "Full kitchenette",
        de: "Voll ausgestattete Küchenzeile",
      },
      { pl: "Balkon i ogród", en: "Balcony & garden", de: "Balkon & Garten" },
      {
        pl: "Idealny dla większych rodzin",
        en: "Great for larger families",
        de: "Ideal für größere Familien",
      },
    ],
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
    alt: {
      pl: "Widok z lotu ptaka na dom",
      en: "Aerial view of the house",
      de: "Luftaufnahme des Hauses",
    },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(1, "DSC_8913.jpg"),
    alt: {
      pl: "Salon apartamentu nr 1",
      en: "Apartment 1 · living room",
      de: "Apartment 1 · Wohnzimmer",
    },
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
    alt: {
      pl: "Wspólny aneks kuchenny",
      en: "Shared kitchenette",
      de: "Gemeinschaftsküche",
    },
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
    alt: {
      pl: "Zawóz z lotu ptaka",
      en: "Zawóz from above",
      de: "Zawóz aus der Luft",
    },
    category: "aerial",
  },
  {
    src: a(2, "DSC_9045.jpg"),
    alt: {
      pl: "Sypialnia apartamentu nr 2",
      en: "Apartment 2 · bedroom",
      de: "Apartment 2 · Schlafzimmer",
    },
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
    alt: {
      pl: "Pokój nr 4 · rodzinny",
      en: "Room 4 · family",
      de: "Zimmer 4 · Familie",
    },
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
    alt: {
      pl: "Bieszczady z lotu ptaka",
      en: "Bieszczady from above",
      de: "Bieszczady aus der Luft",
    },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(1, "DSC_8918.jpg"),
    alt: {
      pl: "Apartament nr 1 · szczegóły",
      en: "Apartment 1 · details",
      de: "Apartment 1 · Details",
    },
    category: "apartment",
  },
  {
    src: h("DSC_9086.jpg"),
    alt: { pl: "Fasada domu", en: "House exterior", de: "Hausfassade" },
    category: "house",
  },
  {
    src: h("DJI_0391.JPG"),
    alt: {
      pl: "Dom w otoczeniu natury",
      en: "House amid nature",
      de: "Haus inmitten der Natur",
    },
    span: "wide",
    category: "aerial",
  },
  {
    src: a(2, "DSC_9067.jpg"),
    alt: {
      pl: "Apartament nr 2 · kuchnia",
      en: "Apartment 2 · kitchen",
      de: "Apartment 2 · Küche",
    },
    category: "apartment",
  },
  {
    src: k("DSC_9026.jpg"),
    alt: {
      pl: "Miejsce na wspólne śniadania",
      en: "Space for shared breakfasts",
      de: "Bereich für gemeinsame Frühstücke",
    },
    category: "kitchen",
  },
  {
    src: h("DSC_9097.jpg"),
    alt: {
      pl: "Wieczór wokół domu",
      en: "Evening around the house",
      de: "Abend rund ums Haus",
    },
    span: "wide",
    category: "house",
  },
  {
    src: r(1, "DSC_9006.jpg"),
    alt: {
      pl: "Pokój nr 1 · szczegóły",
      en: "Room 1 · details",
      de: "Zimmer 1 · Details",
    },
    category: "rooms",
  },
  {
    src: r(1, "DSC_9003.jpg"),
    alt: {
      pl: "Pokój nr 1 · widok",
      en: "Room 1 · view",
      de: "Zimmer 1 · Ansicht",
    },
    category: "rooms",
  },
  {
    src: r(1, "DSC_9009.jpg"),
    alt: {
      pl: "Pokój nr 1 · łazienka",
      en: "Room 1 · bathroom",
      de: "Zimmer 1 · Bad",
    },
    span: "tall",
    category: "rooms",
  },
  {
    src: r(2, "DSC_8991.jpg"),
    alt: {
      pl: "Pokój nr 2 · przestrzeń",
      en: "Room 2 · space",
      de: "Zimmer 2 · Raum",
    },
    category: "rooms",
  },
  {
    src: r(2, "DSC_8993.jpg"),
    alt: {
      pl: "Pokój nr 2 · balkon",
      en: "Room 2 · balcony",
      de: "Zimmer 2 · Balkon",
    },
    category: "rooms",
  },
  {
    src: r(2, "DSC_8998.jpg"),
    alt: {
      pl: "Pokój nr 2 · szczegóły",
      en: "Room 2 · details",
      de: "Zimmer 2 · Details",
    },
    span: "tall",
    category: "rooms",
  },
  {
    src: r(3, "DSC_8956.jpg"),
    alt: {
      pl: "Pokój nr 3 · wnętrze",
      en: "Room 3 · interior",
      de: "Zimmer 3 · Innenraum",
    },
    category: "rooms",
  },
  {
    src: r(3, "DSC_8957.jpg"),
    alt: {
      pl: "Pokój nr 3 · balkon",
      en: "Room 3 · balcony",
      de: "Zimmer 3 · Balkon",
    },
    category: "rooms",
  },
  {
    src: r(3, "DSC_8961.jpg"),
    alt: {
      pl: "Pokój nr 3 · szczegóły",
      en: "Room 3 · details",
      de: "Zimmer 3 · Details",
    },
    span: "tall",
    category: "rooms",
  },
  {
    src: r(4, "DSC_8941.jpg"),
    alt: {
      pl: "Pokój nr 4 · przestrzeń",
      en: "Room 4 · space",
      de: "Zimmer 4 · Raum",
    },
    category: "rooms",
  },
  {
    src: r(4, "DSC_8943.jpg"),
    alt: {
      pl: "Pokój nr 4 · łóżka",
      en: "Room 4 · beds",
      de: "Zimmer 4 · Betten",
    },
    category: "rooms",
  },
  {
    src: r(4, "DSC_8948.jpg"),
    alt: {
      pl: "Pokój nr 4 · szczegóły",
      en: "Room 4 · details",
      de: "Zimmer 4 · Details",
    },
    span: "tall",
    category: "rooms",
  },
  {
    src: a(2, "DSC_9029.jpg"),
    alt: {
      pl: "Apartament większy · sypialnia",
      en: "Larger apartment · bedroom",
      de: "Größeres Apartment · Schlafzimmer",
    },
    category: "apartment",
  },
  {
    src: a(2, "DSC_9035.jpg"),
    alt: {
      pl: "Apartament większy · wnętrze",
      en: "Larger apartment · interior",
      de: "Größeres Apartment · Innenraum",
    },
    category: "apartment",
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
    author: "Kamil Winiarski",
    country: "pl",
    rating: 5,
    text: {
      pl: "Komfortowe pokoje z nowym wyposażeniem. Całe miejsce czyste i schludne. Dobry kontakt z właścicielami. Polecam.",
      en: "Comfortable rooms with brand-new furnishings. The whole place is clean and tidy. Good communication with the hosts. Recommended.",
      de: "Komfortable Zimmer mit neuer Ausstattung. Alles sauber und ordentlich. Guter Kontakt zu den Gastgebern. Empfehlenswert.",
    },
  },
  {
    author: "Natalia Wolska",
    country: "pl",
    rating: 5,
    text: {
      pl: "Polecam! Przytulne, czyste pokoje, dobrze wyposażona kuchnia, zadbany, przepiękny ogród. Świetna lokalizacja niedaleko jeziora. Cisza, spokój. Idealne miejsce na wypoczynek. Właściciele przesympatyczni! Z przyjemnością będziemy tam wracać ❤️",
      en: "Highly recommended! Cosy, clean rooms, a well-equipped kitchen, and a beautifully kept garden. Great location close to the lake. Peace and quiet — the perfect place to unwind. The hosts are lovely! We'll happily be back ❤️",
      de: "Sehr empfehlenswert! Gemütliche, saubere Zimmer, eine gut ausgestattete Küche und ein wunderschön gepflegter Garten. Tolle Lage am See. Ruhe und Erholung pur — der perfekte Ort zum Entspannen. Die Gastgeber sind super sympathisch! Wir kommen gerne wieder ❤️",
    },
  },
  {
    author: "Tomasz Tomaszko",
    country: "pl",
    rating: 5,
    text: {
      pl: "Gorąco polecam. Obiekt położony w bardzo dobrej lokalizacji — blisko sklep, karczma, wypożyczalnia sprzętu wodnego i jazdy konnej. Okolica cicha i spokojna. Pokoje czyste i przestronne. Właścicielka przesympatyczna. Wracamy tutaj za rok.",
      en: "Highly recommended. Great location — shop, inn, water-sports rental and horse riding all nearby. The area is quiet and peaceful. Rooms are clean and spacious. The host is lovely. We'll be back next year.",
      de: "Sehr empfehlenswert. Tolle Lage — Laden, Wirtshaus, Bootsverleih und Reitmöglichkeit gleich in der Nähe. Ruhige, friedliche Umgebung. Sauber und geräumige Zimmer. Die Gastgeberin ist super sympathisch. Nächstes Jahr sind wir wieder da.",
    },
  },
];
