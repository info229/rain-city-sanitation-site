import Link from "next/link";
import { company } from "@/lib/data";

export type CtaGroupProps = {
  centered?: boolean;
  /** Kept for existing callers; the estimate button shows unless showEstimate is false. */
  includeEstimate?: boolean;
  /** Hide the instant-estimate button (e.g. on services the estimator does not price). */
  showEstimate?: boolean;
  /** Put the text-a-photo button first. */
  textFirst?: boolean;
  estimateLabel?: string;
  callLabel?: string;
  textLabel?: string;
  /** Short analytics label for the call/text links (data-track). */
  track?: string;
};

export function CtaGroup({
  centered = false,
  showEstimate = true,
  textFirst = false,
  estimateLabel,
  callLabel = `Call ${company.phoneDisplay}`,
  textLabel = "Text a photo",
  track = "page-cta",
}: CtaGroupProps) {
  const estimate = showEstimate ? (
    <Link key="estimate" className={textFirst ? "cta-secondary" : "cta-primary"} href="/instant-quote">
      {estimateLabel ?? "Get an instant junk removal estimate"}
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
    <div className={`flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`} data-track={track}>
      {textFirst ? [text, call, estimate] : [estimate, call, text]}
    </div>
  );
}
