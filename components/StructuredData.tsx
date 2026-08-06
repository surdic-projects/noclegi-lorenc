import { site, type Locale } from "@/lib/site";
import { rooms, attractions, reviews } from "@/lib/data";
import { getDictionary, localePath } from "@/lib/i18n";
import { asset } from "@/lib/asset";

// Absolute URL for schema.org — always fully qualified so validators and
// crawlers can resolve images/URLs without relying on document context.
const abs = (path: string) => {
  if (/^https?:\/\//.test(path)) return path;
  const p = asset(path);
  return `${site.url}${p.startsWith("/") ? "" : "/"}${p}`;
};

const inLanguage = site.locales.map((l) => l);

const AMENITY_LABELS: Record<string, string> = {
  wifi: "Free Wi-Fi",
  tv: "Television",
  bath: "Private bathroom",
  parking: "Free parking",
  kitchen: "Shared kitchenette",
  privateKitchen: "Private kitchenette",
  heating: "Heating",
  ac: "Air conditioning",
  balcony: "Balcony",
  garden: "Garden access",
  bbq: "BBQ area",
  family: "Family friendly",
  hairDryer: "Hair dryer",
  iron: "Iron",
};

export default function StructuredData({ locale }: { locale?: Locale } = {}) {
  const safeLocale: Locale = locale ?? site.defaultLocale;
  const dict = getDictionary(safeLocale);

  const houseImages = [
    "/photos/house/DJI_0357.JPG",
    "/photos/house/DJI_0368.JPG",
    "/photos/house/DJI_0376.JPG",
    "/photos/house/DJI_0391.JPG",
    "/photos/house/DSC_9082.jpg",
    "/photos/house/DSC_9086.jpg",
    "/photos/house/DSC_9097.jpg",
  ].map(abs);

  const roomImages = rooms.flatMap((r) => r.gallery.map(abs));
  const allImages = [...houseImages, ...roomImages];

  const canonical = `${site.url}${localePath(safeLocale)}`;

  const hotelRooms = rooms.map((room) => {
    const isApartment = room.type === "apartment";
    return {
      "@type": isApartment ? "Suite" : "HotelRoom",
      "@id": `${site.url}#${room.slug}`,
      name: room.name[safeLocale],
      description: room.description[safeLocale],
      url: `${site.url}${localePath(safeLocale, "accommodation")}#${room.slug}`,
      image: room.gallery.map(abs),
      floorSize: {
        "@type": "QuantitativeValue",
        value: room.size,
        unitCode: "MTK",
      },
      occupancy: {
        "@type": "QuantitativeValue",
        maxValue: room.occupancy,
      },
      bed: room.bedConfig[safeLocale],
      numberOfRooms: isApartment ? 2 : 1,
      amenityFeature: room.amenities.map((a) => ({
        "@type": "LocationFeatureSpecification",
        name: AMENITY_LABELS[a] ?? a,
        value: true,
      })),
      offers: {
        "@type": "Offer",
        priceCurrency: "PLN",
        price: room.priceFrom,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: room.priceFrom,
          priceCurrency: "PLN",
          unitText: "per person per night",
        },
        availability: "https://schema.org/InStock",
      },
    };
  });

  const attractionsGraph = attractions.map((att) => ({
    "@type": "TouristAttraction",
    "@id": `${site.url}#${att.slug}`,
    name: att.title[safeLocale],
    description: att.summary[safeLocale],
    image: abs(att.image),
  }));

  const reviewGraph = reviews.map((r) => ({
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: r.rating,
      bestRating: 5,
    },
    author: { "@type": "Person", name: r.author },
    reviewBody: r.text[safeLocale],
  }));

  const lodging = {
    "@type": ["LodgingBusiness", "LocalBusiness"],
    "@id": `${site.url}#lodging`,
    name: site.name,
    alternateName: site.shortName,
    description: dict.seo.homeDescription,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "80 – 125 PLN / person / night",
    currenciesAccepted: "PLN",
    paymentAccepted: "Cash",
    checkinTime: "14:00",
    checkoutTime: "10:00",
    image: allImages,
    logo: abs("/photos/house/DSC_9082.jpg"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.postal,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    hasMap: `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
    areaServed: [
      { "@type": "Place", name: "Zawóz" },
      { "@type": "Place", name: "Solina" },
      { "@type": "Place", name: "Bieszczady" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: site.phone,
        email: site.email,
        availableLanguage: ["Polish", "English", "German"],
      },
    ],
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
        opens: "08:00",
        closes: "22:00",
      },
    ],
    numberOfRooms: rooms.length,
    petsAllowed: false,
    smokingAllowed: false,
    starRating: undefined,
    amenityFeature: [
      "Free Wi-Fi",
      "Free parking",
      "Garden",
      "BBQ area",
      "Heating",
      "Air conditioning (apartments)",
      "Private bathroom in every room",
    ].map((n) => ({
      "@type": "LocationFeatureSpecification",
      name: n,
      value: true,
    })),
    containsPlace: hotelRooms.map((r) => ({ "@id": r["@id"] })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "80",
      bestRating: 5,
      worstRating: 1,
    },
    review: reviewGraph,
    sameAs: [
      `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}`,
    ],
  };

  const organization = {
    "@type": "Organization",
    "@id": `${site.url}#organization`,
    name: site.name,
    url: site.url,
    logo: abs("/photos/house/DSC_9082.jpg"),
    telephone: site.phone,
    email: site.email,
    address: lodging.address,
  };

  const website = {
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    url: site.url,
    name: site.shortName,
    description: dict.seo.homeDescription,
    publisher: { "@id": `${site.url}#organization` },
    inLanguage,
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: dict.seo.homeTitle,
    description: dict.seo.homeDescription,
    inLanguage: safeLocale,
    isPartOf: { "@id": `${site.url}#website` },
    about: { "@id": `${site.url}#lodging` },
    primaryImageOfPage: abs("/photos/house/DJI_0391.JPG"),
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      website,
      organization,
      lodging,
      webpage,
      ...hotelRooms,
      ...attractionsGraph,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
