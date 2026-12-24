import { BaSet } from "@/components/ba-set";
import { ArrowRightIcon, ShieldIcon } from "@/components/icons";
import { JobGallery } from "@/components/job-gallery";
import { googleRating, waLicense, type BaPair, type JobPhoto } from "@/lib/work";

type WorkEvidenceProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  /** public/img/jobs/<folder>/ for owner-added photos. */
  folder: string;
  quote?: { text: string; author: string };
  pairs?: BaPair[];
  photos?: JobPhoto[];
  emptyLabel?: string;
};

/** Proof section for service pages: rating, license, a real review, before/afters and job photos. */
export function WorkEvidence({
  id = "work",
  eyebrow = "Our work",
  title,
  folder,
  quote,
  pairs = [],
  photos = [],
  emptyLabel,
}: WorkEvidenceProps) {
  return (
    <section className="sec-tight evidence" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2 id={`${id}-h`}>{title}</h2>
        </div>

        <div className="proof-row">
          <a className="proof proof-score" href={googleRating.url} rel="noopener">
            <span className="big">{googleRating.score}</span>
            <span>
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>
              <strong>{googleRating.count} Google reviews</strong>
              <span className="go">
                Read them on Google <ArrowRightIcon />
              </span>
            </span>
          </a>
          <div className="proof">
            <ShieldIcon />
            <span>
              <strong>Licensed &amp; insured</strong>
              <span className="sub">WA L&amp;I license {waLicense}</span>
            </span>
          </div>
          {quote ? (
            <figure className="proof proof-quote">
              <blockquote>“{quote.text}”</blockquote>
              <figcaption>{quote.author}</figcaption>
            </figure>
          ) : null}
        </div>

        {pairs.length > 0 ? (
          <div className="mt-8">
            <BaSet pairs={pairs} />
          </div>
        ) : null}

        <div className="mt-8">
          <JobGallery folder={folder} photos={photos} emptyLabel={emptyLabel} />
        </div>
      </div>
    </section>
  );
}
