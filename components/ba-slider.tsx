"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";

type BaSliderProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  wide?: boolean;
  sizes?: string;
};

/**
 * Drag-to-compare before/after photo.
 * Pointer events on the whole photo handle mouse and touch: press or drag anywhere
 * to move the divider (iOS Safari only drags a native range input from its thumb).
 * A range input stays for keyboard and screen reader users.
 */
export function BaSlider({ before, after, beforeAlt, afterAlt, wide = true, sizes = "(min-width: 900px) 640px, 100vw" }: BaSliderProps) {
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; active: boolean } | null>(null);

  const moveTo = useCallback((clientX: number) => {
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    if (r.width <= 0) return;
    const pct = ((clientX - r.left) / r.width) * 100;
    setPos(Math.round(Math.min(100, Math.max(0, pct)) * 10) / 10);
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, active: e.pointerType === "mouse" };
    if (e.pointerType === "mouse") {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      moveTo(e.clientX);
    }
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.active) {
      // Touch: start dragging once the finger moves mostly sideways; vertical swipes keep scrolling the page.
      const dx = Math.abs(e.clientX - d.x);
      const dy = Math.abs(e.clientY - d.y);
      if (dx < 6 && dy < 6) return;
      if (dy > dx) {
        drag.current = null;
        return;
      }
      d.active = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    moveTo(e.clientX);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    // A tap (no drag) on touch jumps the divider to the tap point.
    if (!d.active && e.type === "pointerup") moveTo(e.clientX);
    drag.current = null;
  }

  return (
    <div
      ref={boxRef}
      className={wide ? "ba wide" : "ba"}
      style={{ ["--pos" as string]: `${pos}%` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      <Image src={after} alt={afterAlt} fill sizes={sizes} draggable={false} />
      <Image className="before" src={before} alt={beforeAlt} fill sizes={sizes} draggable={false} />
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
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare before and after. Slide left to see more of the after photo."
      />
    </div>
  );
}
