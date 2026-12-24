import { areas, company } from "@/lib/data";
import { siteUrl } from "@/lib/seo";

const businessId = `${siteUrl}/#business`;

// LocalBusiness schema from the approved SEO draft (02-homepage-and-sitewide-text.md).
// sameAs only lists profiles we have confirmed URLs for. No aggregateRating on purpose.
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": businessId,
  additionalType: "https://schema.org/HomeAndConstructionBusiness",
  name: company.name,
  description:
    "Kirkland-based junk removal, cleanouts, storm debris hauling, roof moss cleaning and pressure washing across Greater Seattle and the Eastside.",
  url: `${siteUrl}/`,
  telephone: "+1-206-973-6485",
  email: company.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kirkland",
    addressRegion: "WA",
    addressCountry: "US",
  },
  areaServed: areas,
  priceRange: "$$",
  sameAs: [company.instagramHref, "https://www.facebook.com/profile.php?id=61566151973819"],
};

type ServiceSchemaInput = {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areaServed?: string[];
};

export function serviceSchema({ name, serviceType, description, path, areaServed = areas }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${siteUrl}${path}`,
    provider: {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: company.name,
      telephone: "+1-206-973-6485",
      url: `${siteUrl}/`,
    },
    areaServed: areaServed.map((city) => ({ "@type": "City", name: city })),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
