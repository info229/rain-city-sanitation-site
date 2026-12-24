import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaGroup } from "@/components/cta-group";
import { MoreServices } from "@/components/more-services";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ServiceGrid } from "@/components/service-grid";
import { restrictedItems } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "What We Take: Junk Removal Items | Rain City Sanitation",
  description:
    "What our junk removal crew takes in Seattle and the Eastside: furniture, appliances, mattresses, hot tubs, yard waste and debris. Text a photo for a quote.",
  path: "/what-we-take",
});

export default function WhatWeTakePage() {
  return (
    <>
      <PageHero
        eyebrow="What We Take"
        title="What our junk removal crew takes in Seattle and the Eastside"
        copy="Single furniture pieces, appliances, hot tubs and full cleanouts. We do the lifting, loading and haul-away. Pickups start at $60. Text a photo and we reply with a price."
      >
        <p className="mt-6 text-sm leading-7 text-muted">
          <Link className="prose-link" href="/junk-removal">
            How our junk removal service works
          </Link>{" "}
          ·{" "}
          <Link className="prose-link" href="/instant-quote">
            Junk removal cost estimate
          </Link>
        </p>
      </PageHero>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Removal Categories"
            title="Everyday pickups and heavier specialty jobs"
            copy="The common categories we haul. Not sure about an item? Text a photo and ask."
          />
          <div className="mt-10">
            <ServiceGrid />
          </div>
        </div>
      </section>

      <MoreServices
        eyebrow="Outdoor Cleanup"
        title="Storm debris, roof moss and pressure washing"
        copy="Yard debris after a storm, moss on the roof or grimy concrete? The same local crew handles these too."
        className="section-space pt-0"
      />

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Special Handling"
              title="Restricted items need approval first"
              copy="Some materials need special disposal or may be declined. Text or call before booking if your load includes anything on this list."
            />
            <div className="mt-8">
              <CtaGroup />
            </div>
          </div>
          <div className="surface-card p-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {restrictedItems.map((item) => (
                <div key={item} className="rounded-2xl border border-line bg-surfaceStrong px-4 py-3 text-sm font-semibold text-ink">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
