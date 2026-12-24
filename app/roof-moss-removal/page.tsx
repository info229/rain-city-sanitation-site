import type { Metadata } from "next";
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

const path = "/roof-moss-removal";
const description =
  "Moss brushed off by hand, roof treated and cleared, debris hauled away. Kirkland-based crew serving the Eastside and Seattle. Text a photo of your roof for a free quote.";

export const metadata: Metadata = pageMetadata({
  title: "Roof Moss Removal & Roof Cleaning in Kirkland and the Eastside | Rain City Sanitation",
  description,
  path,
});

const steps = [
  { title: "Hand brushing.", copy: "We brush the moss off by hand instead of blasting the shingles." },
  { title: "Treatment spray.", copy: "We spray the roof to treat what's left." },
  { title: "Blow-off and cleanup.", copy: "We clear the roof with a leaf blower and haul away the debris." },
];

const whyPoints = [
  "You don't have to climb a wet roof.",
  "Local Kirkland crew. A real person replies to your photo.",
  "We haul the debris away, so it doesn't end up in your beds and gutters.",
  "Rated 5.0 on Google.",
];

const faqs = [
  {
    question: "How do I get a price?",
    answer: "Text a photo of your roof and your address.",
  },
];

const ctaProps = {
  textFirst: true,
  showEstimate: false,
  textLabel: "Text a photo of your roof",
  callLabel: `Call ${company.phoneDisplay}`,
};

export default function RoofMossRemovalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Roof Moss Removal & Roof Cleaning",
          serviceType: "Roof moss removal",
          description,
          path,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <ScrollScene name="roof" />

      <PageHero
        eyebrow="Roof Moss Removal"
        title="Roof Moss Removal in Kirkland, Bellevue and Seattle"
        copy="Western Washington's wet winters grow moss fast, and moss holds water against your shingles. Rain City Sanitation removes it by hand and clears the roof, and you stay safely on the ground."
        ctaProps={ctaProps}
      />

      <WorkEvidence
        eyebrow="Why trust us"
        title="Local, licensed and well reviewed."
        folder="roof"
        quote={{ text: "…general yard cleanup and gutter clearance…", author: "Liz C., Google review" }}
        emptyLabel="Roof job photos coming soon"
      />

      <section className="section-space bg-white">
        <div className="container-shell">
          <SectionHeading eyebrow="Our Process" title="How we clean a roof" />
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="surface-card p-6">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-dark">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <article className="surface-card p-8">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Why homeowners call us</h2>
            <ul className="mt-5 space-y-3">
              {whyPoints.map((point) => (
                <li key={point} className="flex gap-3 text-sm font-semibold leading-7 text-ink">
                  <span aria-hidden="true" className="text-brand-dark">
                    &#10003;
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[2rem] border border-brand/15 bg-brand-soft/70 p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-ink">Pairs well with</h2>
            <ul className="mt-4 space-y-3 text-sm font-semibold">
              <li>
                <Link href="/pressure-washing" className="text-brand-dark underline-offset-4 hover:underline">
                  Pressure washing for driveways, decks and siding
                </Link>
              </li>
              <li>
                <Link
                  href="/storm-debris-yard-waste-removal"
                  className="text-brand-dark underline-offset-4 hover:underline"
                >
                  Storm debris and yard waste removal
                </Link>
              </li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Roof cleaning questions" />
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
