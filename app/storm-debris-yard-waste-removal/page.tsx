import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaGroup } from "@/components/cta-group";
import { FaqAccordion } from "@/components/faq-accordion";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { WorkEvidence } from "@/components/work-evidence";
import { doINeedToBeHomeFaq } from "@/lib/data";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { ogImages, pageMetadata } from "@/lib/seo";
import { baPairs, jobPhotos } from "@/lib/work";

const path = "/storm-debris-yard-waste-removal";
const description =
  "Storm debris, yard waste and downed tree cleanup in Seattle and the Eastside. We load and haul branches, brush and logs. Text a photo for a fast quote.";

export const metadata: Metadata = pageMetadata({
  title: "Storm Debris & Yard Waste Removal | Rain City Sanitation",
  description,
  path,
  ogImage: ogImages.storm,
});

const stormAreas = [
  "Kirkland",
  "Bellevue",
  "Redmond",
  "Bothell",
  "Kenmore",
  "Woodinville",
  "Seattle",
  "Shoreline",
  "Lynnwood",
  "Issaquah",
  "Sammamish",
];

const haulList = [
  "Fallen branches and limbs",
  "Brush, shrubs and hedge trimmings",
  "Bagged leaves and loose yard debris",
  "Broken fencing, lattice and storm-damaged patio items",
  "Downed trees and large limbs already on the ground, cut up and hauled away (not large evergreens)",
  "Small trees cut down and hauled away",
];

const steps = [
  { title: "Text a photo", copy: "Text a photo of the pile and your address or ZIP code." },
  { title: "Get a price", copy: "Someone on our crew replies with a price." },
  { title: "We load and haul.", copy: "You don't need to drag anything to the curb." },
];

const whyPoints = [
  "Rated 5.0 on Google",
  "Local owner-run crew based in Kirkland",
  "Licensed and insured",
  "Open every day, 8 AM to 9 PM",
  "Clear pricing before we start",
];

const faqs = [
  {
    question: "Do I need to move the debris to the curb?",
    answer:
      "No. We can load from the yard. Curbside piles are quicker, and the instant quote shows a curbside discount.",
  },
  {
    question: "How do I get a price?",
    answer:
      "Text a photo of the pile. Seeing it lets us give a real number instead of a guess. Pickups start at $60, and bigger piles are priced by volume and access.",
  },
  {
    question: "Do you cut down trees?",
    answer:
      "Small ones, yes. We cut up and haul trees that are already on the ground, and we can cut down small trees. We don't cut down large evergreens; those need a tree service with heavier equipment. A tree that's leaning, hung up in other trees or near a power line needs an arborist or your utility first.",
  },
  {
    question: "Do you take yard waste when there hasn't been a storm?",
    answer:
      "Yes. Brush, branches, hedge trimmings, leaves and bagged yard waste, any time of year. Text a photo of the pile for a price.",
  },
  doINeedToBeHomeFaq,
];

export default function StormDebrisPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Storm Debris & Yard Waste Removal",
          serviceType: "Storm debris and yard waste removal",
          description,
          path,
          areaServed: stormAreas,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs crumbs={[{ name: "Storm Debris & Yard Waste Removal", path }]} />

      <PageHero
        eyebrow="Storm & Yard Waste"
        title="Storm Debris, Yard Waste and Downed Tree Cleanup in Seattle and the Eastside"
        copy="Branches, limbs, brush and trees that are already down, loaded and hauled to the proper disposal site. We can cut down small trees too, but not large evergreens. Text a photo for a price. Pickups start at $60."
        ctaProps={{ textFirst: true, estimateLabel: "Get an instant estimate" }}
      >
        <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">
          Clearing more than yard debris? We also do{" "}
          <Link className="prose-link" href="/junk-removal">
            junk removal for furniture, appliances and cleanouts
          </Link>{" "}
          and{" "}
          <Link className="prose-link" href="/roof-moss-removal">
            roof moss removal
          </Link>
          .
        </p>
      </PageHero>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading eyebrow="What We Haul" title="What we haul after a storm" />
            <ul className="mt-8 grid gap-3">
              {haulList.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-line bg-surfaceStrong px-5 py-4 text-sm font-semibold leading-7 text-ink"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <figure className="surface-card overflow-hidden">
            <div className="relative h-72 sm:h-96">
              <Image
                src="/gallery-truck.jpg"
                alt="Rain City Sanitation crew unloading a dump trailer of debris at a disposal facility"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <figcaption className="border-t border-line px-5 py-4 text-sm leading-7 text-muted">
              We load it, haul it and take it to the proper disposal site.
            </figcaption>
          </figure>
        </div>
      </section>

      <WorkEvidence
        title="Real yard and storm cleanups."
        folder="storm"
        pairs={[baPairs.sideyard, baPairs.patio]}
        photos={[jobPhotos.stormBranches, jobPhotos.stormLogs, jobPhotos.brushPile, jobPhotos.yardLeaves]}
      />

      <section className="section-space">
        <div className="container-shell">
          <SectionHeading eyebrow="Simple Process" title="How it works" />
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

      <section className="section-space bg-white">
        <div className="container-shell grid gap-8 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-brand/15 bg-brand-soft/70 p-8 shadow-sm">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Stay safe first</h2>
            <p className="mt-4 text-base leading-8 text-muted">
              If a tree or branch is touching a power line, stay well away and call your utility (Puget Sound
              Energy or Seattle City Light) before anyone touches it. We don&apos;t handle anything in contact
              with power lines.
            </p>
          </article>
          <article className="surface-card p-8">
            <h2 className="text-2xl font-extrabold text-ink sm:text-3xl">Why neighbors pick Rain City</h2>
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
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Service Area"
            title="Areas we cover for storm cleanup"
            copy={`${stormAreas.slice(0, -1).join(", ")} and ${stormAreas[stormAreas.length - 1]}, plus nearby communities.`}
          />
          <div>
            <div className="flex flex-wrap gap-3">
              {stormAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink shadow-sm"
                >
                  {area}
                </span>
              ))}
            </div>
            <div className="mt-7">
              <Link href="/areas-we-serve" className="cta-secondary">
                See all areas we serve
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Storm cleanup questions" />
            <div className="mt-8">
              <CtaGroup textFirst estimateLabel="Get an instant estimate" />
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
