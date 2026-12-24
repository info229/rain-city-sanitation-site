import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CtaGroup } from "@/components/cta-group";
import { FaqAccordion } from "@/components/faq-accordion";
import { InstantEstimator } from "@/components/instant-estimator";
import { JsonLd } from "@/components/json-ld";
import { MoreServices } from "@/components/more-services";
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
  "Junk removal in Seattle, Kirkland, Bellevue and the Eastside. Furniture, appliances, hot tubs, cleanouts. Pickups start at $60. Text a photo for a quote.";

export const metadata: Metadata = pageMetadata({
  title: "Junk Removal in Seattle & Eastside | Rain City Sanitation",
  description,
  path,
});

const realJobs = [jobPhotos.stormBranches, jobPhotos.stormLogs, jobPhotos.brushPile, jobPhotos.yardLeaves];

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
          name: "Junk Removal",
          serviceType: "Junk removal",
          description,
          path,
        })}
      />
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs crumbs={[{ name: "Junk Removal", path }]} />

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
          <p className="mt-6 text-muted">
            Branches, brush or a tree already on the ground? See{" "}
            <Link className="prose-link" href="/storm-debris-yard-waste-removal">
              storm debris and yard waste removal
            </Link>
            .
          </p>
        </div>
      </ScrollScene>

      <section id="price" className="section-space price-sec" aria-labelledby="price-h">
        <div className="container-shell">
          <div className="mx-auto mb-8 max-w-3xl">
            <span className="eyebrow">Instant estimate</span>
            <h2 id="price-h" className="h2">
              Get your price range in 30 seconds
            </h2>
            <p className="text-muted">Tap your pile size and big items. Text us a photo to lock it in.</p>
          </div>
          <InstantEstimator stickyBar="in-view" />
        </div>
      </section>

      <PageHero
        eyebrow="Junk Removal"
        titleAs="h2"
        title="Junk removal across King County and south Snohomish County"
        copy="Furniture, appliances, hot tubs, mattresses, garage and estate cleanouts, construction debris and light demolition. Text a photo and we reply with a price. We do the lifting, loading and haul-away. Pickups start at $60."
        ctaProps={ctaProps}
      >
        <ul className="links-row">
          <li className="list-none">
            <Link href="/what-we-take">What our junk removal crew takes</Link>
          </li>
          <li className="list-none">
            <a href="#price">See your price range</a>
          </li>
          <li className="list-none">
            <Link href="/instant-quote">Junk removal cost estimate</Link>
          </li>
          <li className="list-none">
            <Link href="/business-services">Commercial junk removal</Link>
          </li>
          <li className="list-none">
            <Link href="/areas-we-serve">Cities we serve</Link>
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

      <MoreServices title="More from the same local crew" />
    </>
  );
}
