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
    cookies: {
      title: "Ciasteczka",
      body: "Używamy niezbędnych ciasteczek do działania strony oraz opcjonalnych ciasteczek Google Analytics, aby lepiej zrozumieć, jak korzystacie z witryny. Skrypt analityczny wczytujemy dopiero po Twojej zgodzie. Wybór możesz zmienić w każdej chwili.",
      accept: "Akceptuję wszystkie",
      reject: "Tylko niezbędne",
      settingsAria: "Ustawienia ciasteczek",
      settingsLabel: "Ustawienia ciasteczek",
    },
    seo: {
      keywords: [
        "noclegi Zawóz",
        "noclegi nad Soliną",
        "noclegi Bieszczady",
        "pokoje Zawóz",
        "apartamenty Zawóz",
        "apartamenty nad Jeziorem Solińskim",
        "wynajem pokoi Bieszczady",
        "nocleg Solina",
        "kwatery Bieszczady",
        "agroturystyka Zawóz",
        "wakacje w Bieszczadach",
        "wypoczynek nad Soliną",
        "Jezioro Solińskie noclegi",
        "Noclegi Lorenc",
        "Zawóz 78",
      ],
      ogLocale: "pl_PL",
      siteTagline: "Komfortowe pokoje i apartamenty nad Jeziorem Solińskim",
      homeTitle: "Noclegi Zawóz nad Soliną | Noclegi Lorenc",
      homeDescription:
        "Noclegi w Zawozie u Joli i Adama Lorenc — pokoje i apartamenty 10 min od Jeziora Solińskiego. Prywatne łazienki, parking, ogród z grillem.",
      accommodationTitle: "Pokoje i apartamenty w Zawozie | Noclegi Lorenc",
      accommodationDescription:
        "Cztery pokoje 2- i 3-osobowe oraz dwa apartamenty rodzinne z aneksem kuchennym, klimatyzacją i balkonem — spokojny wypoczynek w Bieszczadach.",
      galleryTitle: "Galeria zdjęć — Noclegi Lorenc, Zawóz",
      galleryDescription:
        "Nasze pokoje, apartamenty, wspólny aneks kuchenny, ogród oraz Jezioro Solińskie i bieszczadzkie krajobrazy w jednym miejscu.",
      attractionsTitle: "Atrakcje w okolicy Soliny i Bieszczad",
      attractionsDescription:
        "Jezioro Solińskie, zapora w Solinie z koleją gondolową, szlaki bieszczadzkie, punkty widokowe i lokalne karczmy w zasięgu ręki.",
      pricingTitle: "Cennik pokoi i apartamentów | Noclegi Lorenc",
      pricingDescription:
        "Pokoje od 80 PLN i apartamenty od 125 PLN za osobę za noc. W cenie Wi-Fi, parking oraz ogród z grillem. Zapraszamy do rezerwacji.",
      contactTitle: "Kontakt i rezerwacja | Noclegi Lorenc",
      contactDescription:
        "Zarezerwuj pobyt telefonicznie, przez WhatsApp lub e-mail. Zawóz 78, 38-610 Solina — pomożemy zaplanować Twój urlop nad Soliną.",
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
      callUs: "Ask about availability",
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
      heroSubtitle: "Comfortable rooms and apartments by Lake Solina.",
      whyTitle: "Why visit us",
      whySubtitle:
        "A quiet, peaceful spot, a great base for exploring the area, and friendly, helpful hosts.",
      reasons: [
        {
          title: "10 minutes to the lake",
          body: "A 10-minute walk to the lake — water-sports rental, beach and swimming area.",
        },
        {
          title: "Guest comfort",
          body: "Spacious apartments, comfortable rooms and a garden with a BBQ area.",
        },
        {
          title: "Places to eat",
          body: "Restaurants and seasonal bars nearby serving delicious home-cooked food.",
        },
        {
          title: "Peaceful surroundings",
          body: "Quiet, fresh air and picturesque surroundings. The perfect place to unwind.",
        },
      ],
      accommodationTitle: "Rooms & apartments",
      accommodationSubtitle:
        "Four cosy rooms with private bathrooms and two family apartments — perfect for a quiet getaway.",
      galleryTitle: "Take a look",
      gallerySubtitle: "A glimpse of our gallery — there is much more inside.",
      attractionsTitle: "Nearby attractions",
      attractionsSubtitle:
        "Get inspired and discover the charm of Zawóz and the surrounding villages.",
      reviewsTitle: "What our guests say",
      ctaTitle: "Ask about availability",
      ctaSubtitle:
        "We reply within a few hours. You can also call or message us on WhatsApp — we always answer.",
    },
    accommodation: {
      title: "Accommodation",
      lead: "Four rooms for 2 or 3 guests and two family apartments. All rooms have private bathrooms, Wi-Fi, TV and access to a shared kitchenette.",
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
    cookies: {
      title: "Cookies",
      body: "We use essential cookies to run the site and optional Google Analytics cookies to understand how you use it. The analytics script is only loaded after you accept. You can change your choice at any time.",
      accept: "Accept all",
      reject: "Essential only",
      settingsAria: "Cookie settings",
      settingsLabel: "Cookie settings",
    },
    seo: {
      keywords: [
        "accommodation Zawóz",
        "Lake Solina accommodation",
        "Bieszczady accommodation",
        "rooms in Zawóz",
        "apartments Zawóz",
        "Solina Lake apartments",
        "Bieszczady rooms",
        "guesthouse Solina",
        "Poland Bieszczady holidays",
        "family guesthouse Poland",
        "Noclegi Lorenc",
        "Zawóz 78",
      ],
      ogLocale: "en_US",
      siteTagline: "Comfortable rooms and apartments by Lake Solina",
      homeTitle: "Lake Solina Accommodation | Noclegi Lorenc",
      homeDescription:
        "Family-run guesthouse in Zawóz — comfortable rooms and apartments a 10-min walk from Lake Solina. Private bathrooms, garden with BBQ, quiet setting.",
      accommodationTitle: "Rooms & Apartments in Zawóz | Noclegi Lorenc",
      accommodationDescription:
        "Four rooms for 2–3 guests with private bathrooms and two family apartments with kitchenette, AC and balcony — a quiet stay in Bieszczady.",
      galleryTitle: "Photo Gallery — Noclegi Lorenc, Zawóz",
      galleryDescription:
        "Our rooms, apartments, shared kitchenette, garden and surroundings — Lake Solina and the Bieszczady landscape.",
      attractionsTitle: "Things to Do in Bieszczady & Solina",
      attractionsDescription:
        "Lake Solina, the Solina dam gondola, Bieszczady hiking trails, scenic viewpoints and traditional inns — all within easy reach.",
      pricingTitle: "Prices — Noclegi Lorenc, Zawóz",
      pricingDescription:
        "Rooms from 80 PLN and apartments from 125 PLN per person per night. Wi-Fi, parking and garden with BBQ included. Contact us for a quote.",
      contactTitle: "Contact & Booking | Noclegi Lorenc",
      contactDescription:
        "Book by phone, WhatsApp or email. Zawóz 78, 38-610 Solina, Poland — we'll help you plan your stay by Lake Solina.",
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
      callUs: "Verfügbarkeit anfragen",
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
      heroSubtitle: "Komfortable Zimmer und Apartments am Solina-See.",
      whyTitle: "Warum uns besuchen",
      whySubtitle:
        "Ein ruhiger, friedlicher Ort, ein idealer Ausgangspunkt für Ausflüge und freundliche, hilfsbereite Gastgeber.",
      reasons: [
        {
          title: "10 Minuten zum See",
          body: "10 Minuten zu Fuß zum See — Wassersportverleih, Strand und Badebereich.",
        },
        {
          title: "Komfort für Gäste",
          body: "Geräumige Apartments, gemütliche Zimmer und ein Garten mit Grillplatz.",
        },
        {
          title: "Gastronomie in der Nähe",
          body: "Restaurants und Saisonbars in der Nähe mit köstlicher hausgemachter Küche.",
        },
        {
          title: "Ruhige Umgebung",
          body: "Ruhe, frische Luft und eine malerische Umgebung. Der perfekte Ort zum Entspannen.",
        },
      ],
      accommodationTitle: "Zimmer & Apartments",
      accommodationSubtitle:
        "Vier gemütliche Zimmer mit eigenen Bädern und zwei Familienapartments — ideal für einen ruhigen Urlaub.",
      galleryTitle: "Werfen Sie einen Blick",
      gallerySubtitle:
        "Ein Ausschnitt unserer Galerie — drinnen sehen Sie noch viel mehr.",
      attractionsTitle: "Ausflüge in der Umgebung",
      attractionsSubtitle:
        "Lassen Sie sich inspirieren und entdecken Sie die Reize von Zawóz und den umliegenden Orten.",
      reviewsTitle: "Das sagen unsere Gäste",
      ctaTitle: "Verfügbarkeit anfragen",
      ctaSubtitle:
        "Wir antworten innerhalb weniger Stunden. Sie erreichen uns auch telefonisch oder per WhatsApp — wir sind immer für Sie da.",
    },
    accommodation: {
      title: "Unterkunft",
      lead: "Vier Zimmer für 2 oder 3 Personen und zwei Familienapartments. Alle Zimmer verfügen über eigenes Bad, WLAN, TV und Zugang zur Gemeinschaftsküche.",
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
    cookies: {
      title: "Cookies",
      body: "Wir verwenden essentielle Cookies für den Betrieb der Website und optionale Google Analytics Cookies, um zu verstehen, wie Sie sie nutzen. Das Analyse-Skript wird erst nach Ihrer Zustimmung geladen. Sie können Ihre Auswahl jederzeit ändern.",
      accept: "Alle akzeptieren",
      reject: "Nur essentielle",
      settingsAria: "Cookie-Einstellungen",
      settingsLabel: "Cookie-Einstellungen",
    },
    seo: {
      keywords: [
        "Unterkunft Zawóz",
        "Unterkunft Solina",
        "Unterkunft Bieszczady",
        "Zimmer Zawóz",
        "Apartment Zawóz",
        "Apartment am Solina-See",
        "Ferienwohnung Bieszczady",
        "Pension Solina",
        "Urlaub Bieszczady",
        "Familienunterkunft Polen",
        "Noclegi Lorenc",
        "Zawóz 78",
      ],
      ogLocale: "de_DE",
      siteTagline: "Komfortable Zimmer und Apartments am Solina-See",
      homeTitle: "Unterkunft am Solina-See | Noclegi Lorenc",
      homeDescription:
        "Familiengeführte Pension in Zawóz — komfortable Zimmer und Apartments, 10 Minuten zu Fuß zum Solina-See. Eigene Bäder, Garten mit Grill, ruhige Lage.",
      accommodationTitle: "Zimmer & Apartments in Zawóz | Noclegi Lorenc",
      accommodationDescription:
        "Vier Zimmer für 2–3 Gäste mit eigenem Bad und zwei Familienapartments mit Küchenzeile, Klimaanlage und Balkon — Ruhe in den Bieszczady.",
      galleryTitle: "Galerie — Noclegi Lorenc, Zawóz",
      galleryDescription:
        "Unsere Zimmer, Apartments, Gemeinschaftsküche, den Garten und die Umgebung — Solina-See und die Bieszczady-Landschaft.",
      attractionsTitle: "Ausflüge in Bieszczady & Solina",
      attractionsDescription:
        "Solina-See, Solina-Staudamm mit Gondelbahn, Bieszczady-Wanderwege, Aussichtspunkte und Wirtshäuser — alles ganz in der Nähe.",
      pricingTitle: "Preise — Noclegi Lorenc, Zawóz",
      pricingDescription:
        "Zimmer ab 80 PLN und Apartments ab 125 PLN pro Person pro Nacht. WLAN, Parkplatz und Garten mit Grill inklusive. Angebot anfragen.",
      contactTitle: "Kontakt & Buchung | Noclegi Lorenc",
      contactDescription:
        "Buchen Sie telefonisch, per WhatsApp oder E-Mail. Zawóz 78, 38-610 Solina, Polen — wir helfen Ihnen bei der Planung Ihres Aufenthalts.",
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
