import type { Metadata } from "next";
import { company } from "@/lib/data";

export const siteUrl = "https://www.raincitysanitation.com";

export type OgImage = { url: string; width: number; height: number; alt: string };

// Real job photo (garage cleanout before and after), cropped to 1200x630 for link previews.
export const defaultOgImage: OgImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Garage full of debris before a Rain City Sanitation cleanout, and the same garage cleared after",
};

// Per-page link-preview images. Real job photos only, cropped to 1200x630.
export const ogImages = {
  storm: {
    url: "/og/storm-debris.jpg",
    width: 1200,
    height: 630,
    alt: "Trailer loaded with storm branches next to a trailer of cut logs from a downed tree",
  },
  pressure: {
    url: "/og/pressure-washing.jpg",
    width: 1200,
    height: 630,
    alt: "Driveway partly pressure washed, with the clean concrete next to the section still to be washed",
  },
} satisfies Record<string, OgImage>;

type PageMetadataInput = {
  /** Full title as it should appear in the browser tab and link previews. */
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/what-we-take". */
  path: string;
  /** Link-preview image. Defaults to the garage before/after photo. */
  ogImage?: OgImage;
  /** Open Graph type. Blog posts use "article". */
  ogType?: "website" | "article";
};

/**
 * Builds per-page metadata with a self-referencing canonical URL plus matching
 * Open Graph and Twitter card tags. URLs resolve against metadataBase in app/layout.tsx.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogImage = defaultOgImage,
  ogType = "website",
}: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      locale: "en_US",
      siteName: company.name,
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  };
}
