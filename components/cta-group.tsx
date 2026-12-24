import Link from "next/link";
import { company } from "@/lib/data";

export type CtaGroupProps = {
  centered?: boolean;
  includeEstimate?: boolean;
  /** Hide the instant-estimate button (e.g. on services the estimator does not price). */
  showEstimate?: boolean;
  /** Put the text-a-photo button first. */
  textFirst?: boolean;
  estimateLabel?: string;
  callLabel?: string;
  textLabel?: string;
};

export function CtaGroup({
  centered = false,
  includeEstimate = false,
  showEstimate = true,
  textFirst = false,
  estimateLabel,
  callLabel = "Call Now",
  textLabel = "Text a Photo",
}: CtaGroupProps) {
  const estimate = showEstimate ? (
    <Link key="estimate" className={textFirst ? "cta-secondary" : "cta-primary"} href="/instant-quote">
      {estimateLabel ?? (includeEstimate ? "Start Instant Estimate" : "Get My Estimate")}
    </Link>
  ) : null;
  const call = (
    <a key="call" className="cta-secondary" href={company.phoneHref}>
      {callLabel}
    </a>
  );
  const text = (
    <a key="text" className={textFirst ? "cta-primary" : "cta-secondary"} href={company.textHref}>
      {textLabel}
    </a>
  );

  return (
    <div className={`flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>
      {textFirst ? [text, call, estimate] : [estimate, call, text]}
    </div>
  );
}
