import { site, type Locale } from "@/lib/site";
import { rooms } from "@/lib/data";
import { getDictionary } from "@/lib/i18n";
import { PAGES, lowestApartmentPrice, lowestPrice, pageSeo, pageUrl } from "@/lib/seo";

export const dynamic = "force-static";

// /llms.txt (https://llmstxt.org): a short summary of the guesthouse for AI
// assistants, with links to the main pages. Built from the same facts as the site.
export function GET() {
  const en = getDictionary("en");
  const roomCount = rooms.filter((r) => r.type === "room").length;
  const apartmentCount = rooms.length - roomCount;

  const pageLinks = (locale: Locale) =>
    PAGES.map((p) => {
      const { title, description } = pageSeo(locale, p.key);
      return `- [${title}](${pageUrl(locale, p.key)}): ${description}`;
    }).join("\n");

  const body = `# ${site.name}

> Family-run guesthouse in ${site.address.city}, Bieszczady (south-east Poland), by Lake Solina (Jezioro Solińskie). ${roomCount} rooms with private bathrooms and ${apartmentCount} family apartments. Rooms from ${lowestPrice} PLN and apartments from ${lowestApartmentPrice} PLN per person per night. Bookings directly by phone, WhatsApp or email.

- Address: ${site.address.street}, ${site.address.postal} ${site.address.city}, ${site.address.region}, ${site.address.country}
- Phone and WhatsApp: ${site.phone}
- Email: ${site.email}
- Check-in from 14:00, check-out until 10:00
- Payment: cash only. Pets: not allowed. Children: welcome.
- Included in the price: ${en.pricing.perks.join("; ")}
- Map: ${site.googleMapsUrl}

The site is in Polish (main), English and German.

## Polski

${pageLinks("pl")}

## English

${pageLinks("en")}

## Deutsch

${pageLinks("de")}

## Optional

- [Lody tajskie Zawóz](${site.url}/lody/): Thai rolled ice cream and coffee at the same address.
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
