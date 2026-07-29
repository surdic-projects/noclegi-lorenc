import { site } from "@/lib/site";
import { rooms } from "@/lib/data";

export default function StructuredData() {
  const abs = (path: string) =>
    path.startsWith("http") ? path : `${site.url}${path}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${site.url}#lodging`,
    name: site.name,
    description:
      "Family-run guesthouse with 4 guest rooms and 2 apartments in Zawóz by Lake Solina, in the Bieszczady mountains, Poland.",
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "220 – 650 PLN",
    image: rooms.map((r) => abs(r.image)),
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
    numberOfRooms: rooms.length,
    petsAllowed: false,
    amenityFeature: [
      "Free Wi-Fi",
      "Free parking",
      "Garden",
      "BBQ area",
      "Heating",
      "Private bathroom in every room",
    ].map((n) => ({
      "@type": "LocationFeatureSpecification",
      name: n,
      value: true,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "128",
    },
    sameAs: [site.social.facebook, site.social.instagram],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
