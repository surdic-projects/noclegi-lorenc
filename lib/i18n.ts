import type { Locale } from "./site";

export const dictionaries = {
  pl: {
    nav: {
      home: "Strona główna",
      accommodation: "Noclegi",
      gallery: "Galeria",
      attractions: "Atrakcje",
      pricing: "Cennik",
      contact: "Kontakt & Rezerwacja",
      bookNow: "Zarezerwuj",
    },
    common: {
      learnMore: "Dowiedz się więcej",
      bookNow: "Zarezerwuj pobyt",
      callUs: "Zapytaj o dostępność",
      from: "od",
      perNight: "/ osoba / noc",
      guests: "gości",
      sqm: "m²",
      writeUs: "Napisz do nas",
      sendInquiry: "Wyślij zapytanie",
      seeAll: "Zobacz wszystkie",
      readMore: "Czytaj dalej",
      backHome: "Wróć do strony głównej",
      room: "Pokój",
      apartment: "Apartament",
    },
    amenities: {
      wifi: "Wi-Fi",
      tv: "TV",
      bath: "Prywatna łazienka",
      parking: "Parking",
      kitchen: "Wspólny aneks kuchenny",
      privateKitchen: "Aneks kuchenny",
      heating: "Ogrzewanie",
      ac: "Klimatyzacja",
      balcony: "Balkon",
      garden: "Dostęp do ogrodu",
      bbq: "Grill",
      family: "Pokój rodzinny",
      hairDryer: "Suszarka do włosów",
      iron: "Żelazko",
    },
    home: {
      heroEyebrow: "Zawóz · Bieszczady · Jezioro Solińskie",
      heroTitle: "Twoje miejsce nad Soliną",
      heroSubtitle: "Komfortowe pokoje i apartamenty nad Jeziorem Solińskim.",
      whyTitle: "Dlaczego warto do nas przyjechać",
      whySubtitle:
        "Ciche, spokojne miejsce, dobra baza wypadowa oraz mili i pomocni właściciele.",
      reasons: [
        {
          title: "10 minut do jeziora",
          body: "10 minut pieszo do jeziora — wypożyczalnia sprzętu wodnego, plaża oraz kąpielisko.",
        },
        {
          title: "Komfort dla gości",
          body: "Przestronne apartamenty, wygodne pokoje oraz ogród z miejscem do grillowania.",
        },
        {
          title: "Punkty gastronomiczne",
          body: "W pobliżu restauracje i bary sezonowe z pysznym domowym jedzeniem.",
        },
        {
          title: "Spokojna okolica",
          body: "Cisza, świeże powietrze i malownicza okolica. Idealne miejsce na odpoczynek.",
        },
      ],
      accommodationTitle: "Pokoje i apartamenty",
      accommodationSubtitle:
        "Cztery przytulne pokoje z prywatnymi łazienkami oraz dwa apartamenty rodzinne — idealne na spokojny wypoczynek.",
      galleryTitle: "Spójrz na nas",
      gallerySubtitle:
        "Fragment naszej galerii — w środku zobaczysz znacznie więcej.",
      attractionsTitle: "Atrakcje w okolicy",
      attractionsSubtitle:
        "Zainspiruj się i odkryj uroki Zawozu oraz okolicznych miejscowości.",
      reviewsTitle: "Goście o nas",
      ctaTitle: "Zapytaj o wolny termin",
      ctaSubtitle:
        "Odpowiadamy w ciągu kilku godzin. Możesz zadzwonić lub napisać na WhatsAppie — zawsze odpowiadamy.",
    },
    accommodation: {
      title: "Noclegi",
      lead: "Cztery pokoje 2- i 3-osobowe oraz dwa apartamenty rodzinne. Wszystkie pokoje z prywatnymi łazienkami, Wi-Fi, telewizorem i dostępem do wspólnego aneksu kuchennego.",
      occupancyLabel: "Liczba gości",
      sizeLabel: "Powierzchnia",
      bedLabel: "Łóżka",
      priceLabel: "Cena",
      amenitiesLabel: "Wyposażenie",
      checkAvailability: "Sprawdź dostępność",
    },
    gallery: {
      title: "Galeria",
      lead: "Wnętrza, ogród, jezioro i bieszczadzka przyroda — wszystko w jednym miejscu.",
      filters: {
        all: "Wszystko",
        rooms: "Pokoje",
        apartment: "Apartamenty",
        kitchen: "Aneks kuchenny",
        house: "Dom",
        aerial: "Z lotu ptaka",
      },
    },
    attractions: {
      title: "Atrakcje w okolicy",
      lead: "Co warto zobaczyć i czego nie przegapić podczas pobytu w Zawozie.",
    },
    pricing: {
      title: "Cennik",
      lead: "Przejrzyste ceny dla każdego rodzaju pobytu. Skontaktuj się z nami, aby otrzymać dokładną wycenę.",
      perksTitle: "Co jest w cenie",
      perks: [
        "Pościel",
        "Bezpłatny parking na terenie posesji",
        "Korzystanie z ogrodu i miejsca grillowego",
        "Wi-Fi w całym obiekcie",
      ],
    },
    contact: {
      title: "Kontakt i rezerwacja",
      lead: "Skontaktuj się z nami bezpośrednio — najlepiej telefonicznie lub przez WhatsApp. Pomożemy zaplanować Twój pobyt.",
      howToBookTitle: "Jak zarezerwować",
      howToBookSteps: [
        {
          title: "1. Skontaktuj się z nami",
          body: "Zadzwoń, napisz na WhatsAppie lub wyślij e-mail — wybierz najwygodniejszą formę.",
        },
        {
          title: "2. Podaj termin i liczbę osób",
          body: "Doradzimy w wyborze pokoju lub apartamentu i sprawdzimy dostępność.",
        },
        {
          title: "3. Potwierdzimy rezerwację",
          body: "Otrzymasz od nas potwierdzenie wraz z informacjami przed przyjazdem.",
        },
      ],
      practicalTitle: "Praktyczne informacje",
      practicalItems: [
        { label: "Zameldowanie", value: "od 14:00" },
        { label: "Wymeldowanie", value: "do 10:00" },
        { label: "Dzieci", value: "mile widziane" },
        { label: "Zwierzęta", value: "niedozwolone" },
        { label: "Płatność", value: "wyłącznie gotówka" },
      ],
      sideTitle: "Skontaktuj się z nami bezpośrednio",
      phoneLine: "Telefon",
      whatsappLine: "WhatsApp",
      emailLine: "E-mail",
      addressLine: "Adres",
      mapTitle: "Jak do nas trafić",
    },
    footer: {
      tagline: "Komfortowe noclegi w Zawozie nad Jeziorem Solińskim.",
      quickLinks: "Szybkie linki",
      contactTitle: "Kontakt",
      legal: "Wszystkie prawa zastrzeżone.",
    },
  },
  en: {
    nav: {
      home: "Home",
      accommodation: "Accommodation",
      gallery: "Gallery",
      attractions: "Attractions",
      pricing: "Pricing",
      contact: "Contact & Booking",
      bookNow: "Book now",
    },
    common: {
      learnMore: "Learn more",
      bookNow: "Book your stay",
      callUs: "Call for availability",
      from: "from",
      perNight: "/ person / night",
      guests: "guests",
      sqm: "sqm",
      writeUs: "Write to us",
      sendInquiry: "Send inquiry",
      seeAll: "See all",
      readMore: "Read more",
      backHome: "Back to home",
      room: "Room",
      apartment: "Apartment",
    },
    amenities: {
      wifi: "Wi-Fi",
      tv: "TV",
      bath: "Private bathroom",
      parking: "Parking",
      kitchen: "Shared kitchenette",
      privateKitchen: "Kitchenette",
      heating: "Heating",
      ac: "Air conditioning",
      balcony: "Balcony",
      garden: "Garden access",
      bbq: "BBQ area",
      family: "Family room",
      hairDryer: "Hair dryer",
      iron: "Iron",
    },
    home: {
      heroEyebrow: "Zawóz · Bieszczady · Lake Solina",
      heroTitle: "Your place by Lake Solina",
      heroSubtitle:
        "Family-run guesthouse by Jola and Adam Lorenc — 4 rooms and two apartments in the heart of the Bieszczady mountains, 5 minutes from the lake.",
      whyTitle: "Why stay with us",
      whySubtitle:
        "Comfort trusted by hundreds of guests, hosts who know every forest path, and a place that simply makes you want to stay longer.",
      reasons: [
        {
          title: "5 minutes to the lake",
          body: "Beach, kayaks and boat cruises — all a short walk from our door.",
        },
        {
          title: "Family comfort",
          body: "Spacious apartment and family room, a garden to play in and a BBQ area for long summer evenings.",
        },
        {
          title: "Hosts who care",
          body: "We share the best trails, restaurants and hidden coves — the way we'd recommend them to friends.",
        },
        {
          title: "Quiet surroundings",
          body: "Silence, forest and Bieszczady sunrises — the perfect base after a day of adventure.",
        },
      ],
      accommodationTitle: "Rooms & apartments",
      accommodationSubtitle:
        "Four cosy rooms with private bathrooms and two family apartments — pick what fits your holiday.",
      galleryTitle: "Take a look",
      gallerySubtitle: "A glimpse of our gallery — there is much more inside.",
      attractionsTitle: "Things to do nearby",
      attractionsSubtitle:
        "Bieszczady and Solina offer endless ideas. We will help you plan the perfect day.",
      reviewsTitle: "What our guests say",
      ctaTitle: "Ask about availability",
      ctaSubtitle:
        "We reply within a few hours. You can also call or WhatsApp us — Jola or Adam will always answer.",
    },
    accommodation: {
      title: "Accommodation",
      lead: "Four rooms for 2 or 3 guests and two family apartments. All with private bathrooms, Wi-Fi, TV and access to a shared kitchenette.",
      occupancyLabel: "Guests",
      sizeLabel: "Size",
      bedLabel: "Beds",
      priceLabel: "Price",
      amenitiesLabel: "Amenities",
      checkAvailability: "Check availability",
    },
    gallery: {
      title: "Gallery",
      lead: "Interiors, garden, lake and Bieszczady nature — all in one place.",
      filters: {
        all: "All",
        rooms: "Rooms",
        apartment: "Apartments",
        kitchen: "Kitchenette",
        house: "The house",
        aerial: "From above",
      },
    },
    attractions: {
      title: "Nearby attractions",
      lead: "What to see and what not to miss during your stay in Zawóz.",
    },
    pricing: {
      title: "Pricing",
      lead: "Transparent pricing for every type of stay. Contact us for an exact quote.",
      perksTitle: "Included in your stay",
      perks: [
        "Bed linen",
        "Free on-site parking",
        "Use of the garden and BBQ area",
        "Wi-Fi throughout the property",
      ],
    },
    contact: {
      title: "Contact & booking",
      lead: "Reach us directly — call or WhatsApp works best. We'll help you plan your stay.",
      howToBookTitle: "How to book",
      howToBookSteps: [
        {
          title: "1. Get in touch",
          body: "Call us, message us on WhatsApp or send an email — whichever works best for you.",
        },
        {
          title: "2. Share dates and group size",
          body: "We'll help you pick a room or apartment and confirm availability.",
        },
        {
          title: "3. Booking confirmed",
          body: "You'll receive a confirmation from us along with pre-arrival information.",
        },
      ],
      practicalTitle: "Practical information",
      practicalItems: [
        { label: "Check-in", value: "from 2:00 PM" },
        { label: "Check-out", value: "until 10:00 AM" },
        { label: "Children", value: "welcome" },
        { label: "Pets", value: "not allowed" },
        { label: "Payment", value: "cash only" },
      ],
      sideTitle: "Reach us directly",
      phoneLine: "Phone",
      whatsappLine: "WhatsApp",
      emailLine: "Email",
      addressLine: "Address",
      mapTitle: "How to find us",
    },
    footer: {
      tagline: "Family-run accommodation in Zawóz by Lake Solina.",
      quickLinks: "Quick links",
      contactTitle: "Contact",
      legal: "All rights reserved.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      accommodation: "Unterkunft",
      gallery: "Galerie",
      attractions: "Ausflüge",
      pricing: "Preise",
      contact: "Kontakt & Buchung",
      bookNow: "Jetzt buchen",
    },
    common: {
      learnMore: "Mehr erfahren",
      bookNow: "Jetzt buchen",
      callUs: "Verfügbarkeit anrufen",
      from: "ab",
      perNight: "/ Person / Nacht",
      guests: "Gäste",
      sqm: "m²",
      writeUs: "Schreiben Sie uns",
      sendInquiry: "Anfrage senden",
      seeAll: "Alle ansehen",
      readMore: "Weiterlesen",
      backHome: "Zur Startseite",
      room: "Zimmer",
      apartment: "Apartment",
    },
    amenities: {
      wifi: "WLAN",
      tv: "TV",
      bath: "Eigenes Bad",
      parking: "Parkplatz",
      kitchen: "Gemeinschaftsküche",
      privateKitchen: "Küchenzeile",
      heating: "Heizung",
      ac: "Klimaanlage",
      balcony: "Balkon",
      garden: "Gartenzugang",
      bbq: "Grillplatz",
      family: "Familienzimmer",
      hairDryer: "Haartrockner",
      iron: "Bügeleisen",
    },
    home: {
      heroEyebrow: "Zawóz · Bieszczady · Solina-See",
      heroTitle: "Ihr Platz am Solina-See",
      heroSubtitle:
        "Familiengeführte Pension von Jola und Adam Lorenc — 4 Zimmer und zwei Apartments im Herzen der Bieszczady, 5 Minuten vom See entfernt.",
      whyTitle: "Warum bei uns wohnen",
      whySubtitle:
        "Komfort, dem Hunderte Gäste vertrauen, Gastgeber, die jeden Waldweg kennen, und ein Ort, an dem man gern länger bleibt.",
      reasons: [
        {
          title: "5 Minuten zum See",
          body: "Strand, Kajaks und Schiffsausflüge — alles nur wenige Minuten von unserer Tür entfernt.",
        },
        {
          title: "Familienkomfort",
          body: "Geräumiges Apartment und Familienzimmer, Garten zum Spielen und Grillplatz für lange Sommerabende.",
        },
        {
          title: "Gastgeber mit Herz",
          body: "Wir empfehlen die schönsten Wege, Restaurants und versteckten Buchten — wie unter Freunden.",
        },
        {
          title: "Ruhige Umgebung",
          body: "Stille, Wald und Bieszczady-Sonnenaufgänge — die perfekte Basis nach einem ereignisreichen Tag.",
        },
      ],
      accommodationTitle: "Zimmer & Apartments",
      accommodationSubtitle:
        "Vier gemütliche Zimmer mit eigenen Bädern und zwei Familienapartments — wählen Sie, was zu Ihrem Urlaub passt.",
      galleryTitle: "Werfen Sie einen Blick",
      gallerySubtitle:
        "Ein Ausschnitt unserer Galerie — drinnen sehen Sie noch viel mehr.",
      attractionsTitle: "Aktivitäten in der Umgebung",
      attractionsSubtitle:
        "Bieszczady und Solina bieten unzählige Möglichkeiten. Wir helfen Ihnen, den perfekten Tag zu planen.",
      reviewsTitle: "Das sagen unsere Gäste",
      ctaTitle: "Verfügbarkeit anfragen",
      ctaSubtitle:
        "Wir antworten innerhalb weniger Stunden. Sie erreichen uns auch telefonisch oder per WhatsApp — Jola oder Adam sind immer da.",
    },
    accommodation: {
      title: "Unterkunft",
      lead: "Vier Zimmer für 2 oder 3 Personen und zwei Familienapartments. Alle mit eigenem Bad, WLAN, TV und Zugang zur Gemeinschaftsküche.",
      occupancyLabel: "Gäste",
      sizeLabel: "Größe",
      bedLabel: "Betten",
      priceLabel: "Preis",
      amenitiesLabel: "Ausstattung",
      checkAvailability: "Verfügbarkeit prüfen",
    },
    gallery: {
      title: "Galerie",
      lead: "Innenräume, Garten, See und die Natur der Bieszczady — alles an einem Ort.",
      filters: {
        all: "Alle",
        rooms: "Zimmer",
        apartment: "Apartments",
        kitchen: "Küchenzeile",
        house: "Das Haus",
        aerial: "Aus der Luft",
      },
    },
    attractions: {
      title: "Ausflüge in der Umgebung",
      lead: "Was Sie während Ihres Aufenthalts in Zawóz auf keinen Fall verpassen sollten.",
    },
    pricing: {
      title: "Preise",
      lead: "Transparente Preise für jeden Aufenthalt. Kontaktieren Sie uns für ein individuelles Angebot.",
      perksTitle: "Im Preis enthalten",
      perks: [
        "Bettwäsche",
        "Kostenloser Parkplatz auf dem Gelände",
        "Nutzung von Garten und Grillplatz",
        "WLAN im gesamten Haus",
      ],
    },
    contact: {
      title: "Kontakt & Buchung",
      lead: "Kontaktieren Sie uns direkt — am besten telefonisch oder per WhatsApp. Wir helfen Ihnen bei der Planung Ihres Aufenthalts.",
      howToBookTitle: "So buchen Sie",
      howToBookSteps: [
        {
          title: "1. Kontakt aufnehmen",
          body: "Rufen Sie an, schreiben Sie per WhatsApp oder senden Sie eine E-Mail — ganz wie es Ihnen am besten passt.",
        },
        {
          title: "2. Termin und Gästezahl mitteilen",
          body: "Wir helfen bei der Wahl von Zimmer oder Apartment und prüfen die Verfügbarkeit.",
        },
        {
          title: "3. Buchung bestätigt",
          body: "Sie erhalten eine Bestätigung mit allen Informationen vor der Anreise.",
        },
      ],
      practicalTitle: "Praktische Informationen",
      practicalItems: [
        { label: "Check-in", value: "ab 14:00 Uhr" },
        { label: "Check-out", value: "bis 10:00 Uhr" },
        { label: "Kinder", value: "willkommen" },
        { label: "Haustiere", value: "nicht erlaubt" },
        { label: "Zahlung", value: "nur Barzahlung" },
      ],
      sideTitle: "Direkt erreichbar",
      phoneLine: "Telefon",
      whatsappLine: "WhatsApp",
      emailLine: "E-Mail",
      addressLine: "Adresse",
      mapTitle: "So finden Sie uns",
    },
    footer: {
      tagline: "Familiengeführte Unterkunft in Zawóz am Solina-See.",
      quickLinks: "Schnellzugriff",
      contactTitle: "Kontakt",
      legal: "Alle Rechte vorbehalten.",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function localePath(locale: Locale, path: string = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${locale}/${clean}` : `/${locale}`;
}
