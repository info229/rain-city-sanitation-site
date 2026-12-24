import { BaSlider } from "@/components/ba-slider";
import type { BaPair } from "@/lib/work";

type BaSetProps = {
  pairs: BaPair[];
  /** Optional clearly marked placeholder tiles, e.g. "Pressure washing before/after". */
  comingSoon?: string[];
};

/** Grid of drag-to-compare before/after photos with short generic captions. */
export function BaSet({ pairs, comingSoon = [] }: BaSetProps) {
  return (
    <div className="ba-set">
      {pairs.map((pair) => (
        <figure key={pair.id} className="ba-item">
          <BaSlider
            before={pair.before}
            after={pair.after}
            beforeAlt={pair.beforeAlt}
            afterAlt={pair.afterAlt}
            wide={false}
            sizes="(min-width: 1100px) 280px, (min-width: 560px) 45vw, 100vw"
          />
          <figcaption className="ba-cap">{pair.caption}</figcaption>
        </figure>
      ))}
      {comingSoon.map((label) => (
        <div key={label} className="ba-item">
          <div className="ba-soon">
            <span className="eyebrow">Coming soon</span>
            <p>{label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
