import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { AreaChips } from "@/components/area-chips";
import { CtaGroup } from "@/components/cta-group";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { areas } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Service Areas: Seattle & the Eastside | Rain City Sanitation",
  description:
    "Junk removal, roof moss removal and pressure washing across King County and south Snohomish County, from Seattle to Kirkland. Text a photo for a quote.",
  path: "/areas-we-serve",
});

const services = [
  { href: "/junk-removal", label: "Junk removal" },
  { href: "/storm-debris-yard-waste-removal", label: "Storm debris and yard waste removal" },
  { href: "/roof-moss-removal", label: "Roof moss removal" },
  { href: "/pressure-washing", label: "Pressure washing" },
];

export default function AreasWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Areas We Serve"
        title="Service areas across Seattle, the Eastside and south Snohomish County"
        copy="Based in Kirkland, we serve King County and south Snohomish County every day from 8 AM to 9 PM. Junk pickups start at $60. Text a photo with your address and we reply with a price."
      />

      <section className="section-space">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Cities"
              title="Cities we serve"
              copy={`${areas.slice(0, -1).join(", ")} and ${areas[areas.length - 1]}, plus nearby neighborhoods.`}
            />
            <ul className="mt-6 space-y-2 text-sm font-semibold">
              {services.map((service) => (
                <li key={service.href}>
                  <Link className="prose-link" href={service.href}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="surface-card p-7">
            <AreaChips />
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-shell grid gap-6 lg:grid-cols-3">
          {[
            {
              title: "Seattle",
              copy:
                "Houses, alley pickups, apartment turnovers and storefronts across Seattle. Text a photo and the address for a price.",
            },
            {
              title: "Eastside",
              copy:
                "Kirkland is home base. Bellevue, Redmond, Issaquah, Sammamish, Woodinville, Bothell, Kenmore, Mercer Island and Newcastle are all on our regular routes.",
            },
            {
              title: "South King and south Snohomish County",
              copy:
                "Renton and Kent to the south, Shoreline and Lynnwood to the north. Same-day or next-day pickup depends on the schedule and job size.",
            },
          ].map((area) => (
            <article key={area.title} className="surface-card p-7">
              <h2 className="text-2xl font-extrabold text-ink">{area.title}</h2>
              <p className="mt-4 text-sm leading-7 text-muted">{area.copy}</p>
            </article>
          ))}
        </div>
        <div className="container-shell mt-8 rounded-2xl border border-brand/20 bg-brand-soft p-6 text-sm leading-7 text-brand-dark">
          Just outside these cities? Text your ZIP code. We often help nearby areas when the schedule lines up.
        </div>
      </section>

      <section className="section-space">
        <div className="container-shell surface-card p-8 sm:p-10">
          <h2 className="text-3xl font-extrabold text-ink">Get a price by text</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
            Text photos and your address for the quickest reply. Pickups start at $60.
          </p>
          <div className="mt-8">
            <CtaGroup textFirst />
          </div>
        </div>
      </section>
    </>
  );
}
