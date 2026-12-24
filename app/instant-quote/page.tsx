import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InstantEstimator } from "@/components/instant-estimator";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = pageMetadata({
  title: "Junk Removal Cost Estimate, Seattle | Rain City Sanitation",
  description:
    "See what junk removal costs in Seattle and the Eastside. Pick your pile size and items for an instant price range. Pickups start at $60. Text to book.",
  path: "/instant-quote",
});

export default function InstantQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Instant Estimate"
        title="Junk removal cost in Seattle and the Eastside: get a price range"
        copy="Tap your pile size and any big items. Your price range updates as you go. Pickups start at $60. Then text us a photo to lock it in."
        showCtas={false}
      >
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">
          Want the details behind the number? Read{" "}
          <Link className="prose-link" href="/blog/what-affects-junk-removal-pricing">
            what affects junk removal pricing
          </Link>{" "}
          or see{" "}
          <Link className="prose-link" href="/junk-removal">
            how our junk removal works
          </Link>
          .
        </p>
      </PageHero>

      <section className="section-space">
        <div className="container-shell">
          <InstantEstimator />
        </div>
      </section>
    </>
  );
}
