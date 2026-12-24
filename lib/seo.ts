import type { Metadata } from "next";
import { company } from "@/lib/data";

export const siteUrl = "https://www.raincitysanitation.com";

// Real job photo (garage cleanout before and after), cropped to 1200x630 for link previews.
export const defaultOgImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Garage full of debris before a Rain City Sanitation cleanout, and the same garage cleared after",
};

type PageMetadataInput = {
  /** Full title as it should appear in the browser tab and link previews. */
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/what-we-take". */
  path: string;
};

/**
 * Builds per-page metadata with a self-referencing canonical URL plus matching
 * Open Graph and Twitter card tags. URLs resolve against metadataBase in app/layout.tsx.
 */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: company.name,
      url: path,
      title,
      description,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultOgImage.url],
    },
  };
}
