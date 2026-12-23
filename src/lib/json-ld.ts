import { site, type Locale } from "./site";
import { rooms } from "./data";
import { getDictionary } from "./i18n";
import {
  fillFacts,
  lowestPrice,
  pageEntry,
  pageSeo,
  pageUrl,
  photoUrl,
  type PageKey,
} from "./seo";

// Schema.org graph: only facts that are also stated on the visible pages. Name,
// address, prices and rooms come from site.ts / data.ts; check-in/out, payment,
// pets and amenities mirror the house rules and pricing copy in i18n.ts.
// No opening hours or review texts nobody confirmed.

const LODGING_ID = `${site.url}/#lodging`;
const WEBSITE_ID = `${site.url}/#website`;

const AMENITIES = [
  "Free Wi-Fi",
  "Free parking",
  "Garden",
  "BBQ area",
  "Heating",
  "Private bathroom in every room",
  "Air conditioning (apartments)",
];

/** Site-wide: the guesthouse and the website. Rendered once per page by the locale layout. */
export function businessGraph(locale: Locale) {
  const dict = getDictionary(locale);
  const highestPrice = Math.max(...rooms.map((r) => r.priceFrom));
  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${site.url}/`,
      name: site.shortName,
      alternateName: site.name,
      inLanguage: [...site.locales],
      publisher: { "@id": LODGING_ID },
    },
    {
      "@type": "LodgingBusiness",
      "@id": LODGING_ID,
      name: site.name,
      alternateName: site.shortName,
      description: fillFacts(dict.seo.homeDescription),
      url: pageUrl(locale, "home"),
      telephone: site.phoneRaw,
      email: site.email,
      image: [
        "/photos/house/DJI_0391.JPG",
        "/photos/house/DSC_9082.jpg",
        "/photos/house/DSC_9086.jpg",
        "/photos/house/DJI_0357.JPG",
      ].map(photoUrl),
      priceRange: `${lowestPrice}–${highestPrice} PLN`,
      currenciesAccepted: "PLN",
      paymentAccepted: "Cash",
      checkinTime: "14:00",
      checkoutTime: "10:00",
      petsAllowed: false,
      numberOfRooms: rooms.length,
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
      hasMap: site.googleMapsUrl,
      amenityFeature: AMENITIES.map((name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      })),
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: site.rating.value,
        reviewCount: site.rating.count,
        bestRating: 5,
        worstRating: 1,
      },
      sameAs: [site.googleMapsUrl],
    },
  ];
}

const PAGE_TYPES: Partial<Record<PageKey, string>> = {
  contact: "ContactPage",
  gallery: "CollectionPage",
};

/** Per page: the WebPage, its breadcrumb, and (on the accommodation page) the rooms. */
export function pageGraph(locale: Locale, page: PageKey) {
  const dict = getDictionary(locale);
  const url = pageUrl(locale, page);
  const { title, description } = pageSeo(locale, page);
  const graph: Record<string, unknown>[] = [
    {
      "@type": PAGE_TYPES[page] ?? "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: locale,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": LODGING_ID },
      primaryImageOfPage: { "@type": "ImageObject", url: photoUrl(pageEntry(page).image) },
      ...(page === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    },
  ];

  if (page !== "home") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: dict.nav.home, item: pageUrl(locale, "home") },
        { "@type": "ListItem", position: 2, name: dict.nav[page], item: url },
      ],
    });
  }

  if (page === "accommodation") {
    for (const room of rooms) {
      graph.push({
        "@type": room.type === "apartment" ? "Suite" : "HotelRoom",
        "@id": `${url}#${room.slug}`,
        url: `${url}#${room.slug}`,
        name: room.name[locale],
        description: room.description[locale],
        image: room.gallery.map(photoUrl),
        containedInPlace: { "@id": LODGING_ID },
        floorSize: { "@type": "QuantitativeValue", value: room.size, unitCode: "MTK" },
        occupancy: { "@type": "QuantitativeValue", maxValue: room.occupancy },
        bed: room.bedConfig[locale],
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
        },
      });
    }
  }

  return graph;
}
