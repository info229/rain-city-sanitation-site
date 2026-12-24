import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

const outdoorServices = [
  {
    href: "/storm-debris-yard-waste-removal",
    title: "Storm Debris & Yard Waste",
    copy: "Branches, brush, bagged leaves and downed trees already on the ground, loaded and hauled away.",
  },
  {
    href: "/roof-moss-removal",
    title: "Roof Moss Removal",
    copy: "Roof inspected, moss removed by hand, shingles cleaned and treated, gutters cleared.",
  },
  {
    href: "/pressure-washing",
    title: "Pressure Washing",
    copy: "Driveways, walkways, patios, decks, siding, fences and commercial properties.",
  },
];

type MoreServicesProps = {
  eyebrow?: string;
  title?: string;
  copy?: string;
  className?: string;
};

export function MoreServices({
  eyebrow = "More Services",
  title = "Outdoor cleanup from the same local crew",
  copy,
  className = "section-space",
}: MoreServicesProps) {
  return (
    <section className={className}>
      <div className="container-shell">
        <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {outdoorServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="surface-card block p-6 transition hover:-translate-y-0.5 hover:border-brand/20 hover:shadow-lift"
            >
              <h3 className="text-xl font-bold text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{service.copy}</p>
              <p className="mt-5 text-sm font-bold text-brand-dark" aria-hidden="true">
                See details
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
