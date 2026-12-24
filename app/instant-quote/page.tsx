import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { InstantEstimator } from "@/components/instant-estimator";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = pageMetadata({
  title: "Instant Quote | Rain City Sanitation",
  description:
    "Build your pickup, answer a few quick questions, and get an instant junk removal estimate for Seattle and the Eastside.",
  path: "/instant-quote",
});

export default function InstantQuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Instant Estimate"
        title="Instant junk removal price range"
        copy="Tap your pile size and any big items. Your price range updates as you go. Then text us a photo to lock it in."
        showCtas={false}
      />

      <section className="section-space">
        <div className="container-shell">
          <InstantEstimator />
        </div>
      </section>
    </>
  );
}
