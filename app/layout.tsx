import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { company } from "@/lib/data";
import { localBusinessSchema } from "@/lib/schema";
import { defaultOgImage, siteUrl } from "@/lib/seo";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rain City Sanitation | Fast Seattle Junk Removal",
    template: "%s | Rain City Sanitation",
  },
  description:
    "Fast, affordable junk removal across Greater Seattle and the Eastside. Text a photo, get a clear quote, and book same-day or next-day haul-away.",
  icons: {
    icon: "/favicon.png",
  },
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} pb-24 sm:pb-0`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileCtaBar />
        <JsonLd data={localBusinessSchema} />
      </body>
    </html>
  );
}
