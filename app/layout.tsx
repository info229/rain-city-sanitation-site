import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./night.css";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { company } from "@/lib/data";
import { localBusinessSchema } from "@/lib/schema";
import { defaultOgImage, siteUrl } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Junk Removal, Moss & Pressure Washing | Rain City Sanitation",
    template: "%s | Rain City Sanitation",
  },
  description:
    "Junk removal, roof moss removal and pressure washing in Kirkland, Seattle and the Eastside. Pickups start at $60. Text a photo for a fast quote today.",
  // Favicon and Apple touch icon come from app/icon.png and app/apple-icon.png; the manifest from app/manifest.ts.
  applicationName: company.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: company.name,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultOgImage.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#07121F",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} t-night has-mbar`}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileCtaBar />
        <JsonLd data={localBusinessSchema} />
      </body>
    </html>
  );
}
