import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaGroup } from "@/components/cta-group";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { ScrollScene } from "@/components/scenes/scroll-scene";
import { SectionHeading } from "@/components/section-heading";
import { WorkEvidence } from "@/components/work-evidence";
import { company } from "@/lib/data";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const path = "/pressure-washing";
const description =
  "Driveways, patios, decks, siding and fences cleaned by a local Kirkland crew. Text a photo for a free quote.";

export const metadata: Metadata = pageMetadata({
  title: "Pressure Washing in Kirkland, Bellevue and Seattle | Rain City Sanitation",
  description,
  path,
});

const surfaces: { label: string; href?: string }[] = [
  { label: "Driveways and walkways" },
  { label: "Patios" },
  { label: "Decks" },
  { label: "Siding" },
  { label: "Fences" },
  { label: "Commercial sidewalks and storefronts", href: "/business-services/retail-companies" },
];

const pairsWith = [
  { label: "Roof moss removal", href: "/roof-moss-removal" },
  { label: "Storm and yard debris cleanup", href: "/storm-debris-yard-waste-removal" },
  { label: "Junk removal before a sale (real estate)", href: "/business-services/real-estate-agents" },
  { label: "Junk removal for move-outs (property management)", href: "/business-services/property-management" },
];

const faqs = [
  {
    question: "How do I get a price?",
    answer: "Text a photo and the rough size of the area.",
  },
];

const ctaProps = {
  textFirst: true,
  showEstimate: false,
  textLabel: "Text a photo",
  callLabel: `Call ${company.phoneDisplay}`,
};

export default function PressureWashingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Pressure Washing",
          serviceType: "Pressure washing",
          description,
          path,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <ScrollScene name="wash" />

      <PageHero
        eyebrow="Pressure Washing"
        title="Pressure Washing for Driveways, Decks, Siding and Fences"
        copy="Moss, algae and grime make concrete slick and dark through the Northwest winter. We wash it back to clean."
        ctaProps={ctaProps}
      />

      <WorkEvidence
        eyebrow="Why trust us"
        title="Local, licensed and well reviewed."
        folder="pressure-washing"
        emptyLabel="Pressure washing job photos coming soon"
      />

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="Surfaces" title="What we clean" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {surfaces.map((surface) => (
                <li
                  key={surface.label}
                  className="rounded-2xl border border-line bg-surfaceStrong px-5 py-4 text-sm font-semibold leading-7 text-ink"
                >
                  {surface.href ? (
                    <Link href={surface.href} className="text-brand-dark underline-offset-4 hover:underline">
                      {surface.label}
                    </Link>
                  ) : (
                    surface.label
                  )}
                </li>
              ))}
            </ul>
          </div>
          <figure className="surface-card overflow-hidden">
            <div className="relative h-96 sm:h-[28rem]">
              <Image
                src="/gallery-clean-finish.jpg"
                alt="Driveway partly pressure washed, showing the cleaned concrete next to the section still to be washed"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <figcaption className="border-t border-line px-5 py-4 text-sm leading-7 text-muted">
              A driveway mid-wash: cleaned concrete on one side, the untouched section on the other.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="More Services" title="Pairs well with" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pairsWith.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="surface-card block p-6 text-base font-bold text-ink transition hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-lift"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Pressure washing questions" />
            <div className="mt-8">
              <CtaGroup {...ctaProps} />
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
