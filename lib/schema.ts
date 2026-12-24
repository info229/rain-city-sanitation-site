import { areas, company } from "@/lib/data";
import { defaultOgImage, siteUrl } from "@/lib/seo";

// Structured data helpers. Rules for this site:
// - One sitewide LocalBusiness (rendered in app/layout.tsx); everything else points to it by @id.
// - No AggregateRating or Review markup about ourselves. Google treats self-serving reviews as
//   ineligible for rich results, so the 5.0 / 84 reviews line stays visible text only.
// - FAQPage only where the same questions and answers are visible on the page.
// - No street address: service-area business, locality/region/country only.

export const businessId = `${siteUrl}/#business`;

const abs = (path: string) => `${siteUrl}${path}`;

function cityList(cities: string[]) {
  return cities.map((city) => ({
    "@type": "City",
    name: city,
    containedInPlace: { "@type": "State", name: "Washington" },
  }));
}

/** The four core services, used in the sitewide OfferCatalog. */
export const coreServices = [
  {
    name: "Junk Removal",
    path: "/junk-removal",
    serviceType: "Junk removal",
    description:
      "Furniture, appliances, hot tubs, mattresses, garage and estate cleanouts, construction debris and light demolition, loaded and hauled away.",
    minPrice: company.startingPrice,
  },
  {
    name: "Storm Debris & Yard Waste Removal",
    path: "/storm-debris-yard-waste-removal",
    serviceType: "Storm debris and yard waste removal",
    description:
      "Yard waste, storm debris and cleanup of trees that are already down, cut up and hauled away. Large evergreens are not included.",
  },
  {
    name: "Roof Moss Removal",
    path: "/roof-moss-removal",
    serviceType: "Roof moss removal",
    description: "Roof inspection, moss removed by hand, shingles cleaned and treated, gutters cleared.",
  },
  {
    name: "Pressure Washing",
    path: "/pressure-washing",
    serviceType: "Pressure washing",
    description: "Pressure washing for driveways, decks, siding, fences and commercial properties.",
  },
] as const;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": businessId,
  name: company.name,
  description:
    "Kirkland-based junk removal, storm debris and yard waste removal, roof moss removal and pressure washing across King County and south Snohomish County.",
  url: `${siteUrl}/`,
  logo: abs("/icon-512.png"),
  image: abs(defaultOgImage.url),
  telephone: "+1-206-973-6485",
  email: company.email,
  priceRange: "From $60",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kirkland",
    addressRegion: "WA",
    addressCountry: "US",
  },
  areaServed: cityList(areas),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "21:00",
    },
  ],
  hasMap: company.mapsHref,
  sameAs: [company.facebookHref, company.instagramHref, company.mapsHref],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: coreServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        serviceType: service.serviceType,
        url: abs(service.path),
      },
      ...("minPrice" in service
        ? {
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: service.minPrice,
              priceCurrency: "USD",
            },
          }
        : {}),
    })),
  },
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
    "@id": `${abs(path)}#service`,
    name,
    serviceType,
    description,
    url: abs(path),
    provider: { "@id": businessId },
    areaServed: cityList(areaServed),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.path === "/" ? `${siteUrl}/` : abs(crumb.path),
    })),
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

type BlogPostingInput = {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
};

export function blogPostingSchema({ title, description, path, datePublished, dateModified }: BlogPostingInput) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    url: abs(path),
    mainEntityOfPage: abs(path),
    image: abs(defaultOgImage.url),
    datePublished,
    dateModified: dateModified ?? datePublished,
    author: { "@type": "Organization", "@id": businessId, name: company.name, url: `${siteUrl}/` },
    publisher: { "@id": businessId },
    inLanguage: "en-US",
  };
}
