"use client";

import Image from "next/image";
import { useState } from "react";

type BaSliderProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  wide?: boolean;
  sizes?: string;
};

/** Drag-to-compare before/after photo. Uses a native range input, so it works with keyboard and touch. */
export function BaSlider({ before, after, beforeAlt, afterAlt, wide = true, sizes = "(min-width: 900px) 640px, 100vw" }: BaSliderProps) {
  const [pos, setPos] = useState(50);

  return (
    <div className={wide ? "ba wide" : "ba"} style={{ ["--pos" as string]: `${pos}%` }}>
      <Image src={after} alt={afterAlt} fill sizes={sizes} />
      <Image className="before" src={before} alt={beforeAlt} fill sizes={sizes} />
      <span className="lab l">Before</span>
      <span className="lab r">After</span>
      <span className="bar" />
      <span className="knob">
        <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 7-5 5 5 5" />
          <path d="m15 7 5 5-5 5" />
        </svg>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after. Slide left to see more of the after photo."
      />
    </div>
  );
}
