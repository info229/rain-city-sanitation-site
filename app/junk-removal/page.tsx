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
import { company, faqs } from "@/lib/data";
import { faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { baPairs, jobPhotos } from "@/lib/work";

const path = "/junk-removal";
const description =
  "Junk removal and yard cleanup in Kirkland, Seattle and the Eastside. Pickups start at $60. Text a photo for a price. Furniture, appliances, cleanouts, storm debris and yard waste.";

export const metadata: Metadata = pageMetadata({
  title: "Junk Removal & Yard Cleanup in Kirkland, Seattle and the Eastside | Rain City Sanitation",
  description,
  path,
});

const realJobs = [
  { src: "/img/rcs-storm-branches-trailer-800.webp", caption: "Mossy storm branches, loaded", alt: "Trailer loaded with mossy storm branches" },
  { src: "/img/rcs-storm-logs-trailer-800.webp", caption: "Cut logs, hauled", alt: "Trailer loaded with cut logs from a storm cleanup" },
  { src: "/img/rcs-yard-brush-pile-800.webp", caption: "Brush pile, before pickup", alt: "Yard brush pile waiting for pickup" },
  { src: "/img/rcs-yard-leaves-trailer-800.webp", caption: "Yard leaves, hauled", alt: "Trailer loaded with yard leaves" },
];

const ctaProps = {
  textFirst: true,
  showEstimate: false,
  textLabel: "Text a photo",
  callLabel: `Call ${company.phoneDisplay}`,
};

export default function JunkRemovalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Junk Removal & Yard Cleanup",
          serviceType: "Junk removal",
          description,
          path,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <ScrollScene name="junk">
        <div className="wrap real">
          <span className="eyebrow">Real jobs</span>
          <h2 className="h2">Yard &amp; storm cleanups.</h2>
          <div className="real-strip">
            {realJobs.map((job) => (
              <figure key={job.src}>
                <Image src={job.src} alt={job.alt} width={600} height={800} sizes="(min-width: 900px) 260px, 45vw" />
                <figcaption>{job.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </ScrollScene>

      <PageHero
        eyebrow="Junk Removal"
        title="Junk Removal in Seattle and the Eastside"
        copy="Furniture, appliances, garage and estate cleanouts, construction debris, yard waste and storm cleanup. Text a photo and we'll reply with a price. We do the lifting, loading and haul-away. Pickups start at $60."
        ctaProps={ctaProps}
      >
        <ul className="links-row">
          <li className="list-none">
            <Link href="/what-we-take">What we take</Link>
          </li>
          <li className="list-none">
            <Link href="/instant-quote">Instant quote</Link>
          </li>
          <li className="list-none">
            <Link href="/storm-debris-yard-waste-removal">Storm debris &amp; yard waste</Link>
          </li>
          <li className="list-none">
            <Link href="/areas-we-serve">Areas we serve</Link>
          </li>
        </ul>
      </PageHero>

      <WorkEvidence
        title="Cleared, loaded, hauled."
        folder="junk"
        pairs={[baPairs.carport, baPairs.patio, baPairs.sideyard, baPairs.garage]}
        photos={[jobPhotos.truckWood]}
      />

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title="Junk removal questions" />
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
