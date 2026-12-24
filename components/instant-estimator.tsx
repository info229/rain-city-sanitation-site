"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CameraIcon, PhoneIcon } from "@/components/icons";
import { company } from "@/lib/data";
import {
  calculateEstimate,
  estimateItems,
  formatCurrency,
  SERVICE_FEE,
  type EstimateItemId,
  type EstimateSelections,
} from "@/lib/estimator";

// Prices and price logic live in lib/estimator.ts and are unchanged.
// This component only decides how people pick things.

type PileId = "small-misc" | "medium-misc" | "large-misc";

const piles: { id: PileId | "none"; label: string; note: string; boxes: number }[] = [
  { id: "none", label: "No loose pile", note: "Just specific items", boxes: 0 },
  { id: "small-misc", label: "Small pile", note: "Bags, boxes, a few loose things", boxes: 1 },
  { id: "medium-misc", label: "Medium pile", note: "Loose cleanup or build debris", boxes: 2 },
  { id: "large-misc", label: "Large pile", note: "Big loose pile or debris", boxes: 3 },
];

const chipLabels: Partial<Record<EstimateItemId, string>> = {
  "mattress-box-spring-small": "Mattress / box spring (full or smaller)",
  "mattress-box-spring-large": "Mattress / box spring (queen+)",
  "couch-loveseat": "Couch / loveseat",
  "recliner-sleeper": "Recliner / sleeper",
  "small-furniture": "Small furniture",
  "medium-furniture": "Medium furniture",
  "large-furniture": "Large furniture",
  appliance: "Appliance (not fridge or AC)",
  electronics: "TV / electronics",
  "yard-waste": "Yard waste (per cubic yard)",
  "construction-debris": "Construction debris (per ton)",
};

const pileIds = new Set<EstimateItemId>(["small-misc", "medium-misc", "large-misc"]);
const chipItems = estimateItems.filter((item) => !pileIds.has(item.id));

const initialSelections: EstimateSelections = {
  items: {},
  stairs: "none",
  access: "inside",
  disassembly: false,
  sameDay: false,
  heavyMaterial: false,
  zip: "",
  name: "",
  phone: "",
  typedSignature: "",
  approvalChecked: false,
};

function PileArt({ boxes }: { boxes: number }) {
  // Simple stacked-box drawing: more boxes = bigger pile.
  const spots = [
    { x: 26, y: 20 },
    { x: 8, y: 20 },
    { x: 44, y: 20 },
  ].slice(0, boxes);
  return (
    <svg aria-hidden="true" viewBox="0 0 64 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M2 38h60" strokeLinecap="round" />
      {boxes === 0 ? <path d="M24 20h16M32 12v16" strokeLinecap="round" opacity=".6" /> : null}
      {spots.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width="14" height="17" rx="2" />
      ))}
      {boxes >= 2 ? <rect x="17" y="4" width="14" height="15" rx="2" /> : null}
      {boxes >= 3 ? <rect x="34" y="4" width="14" height="15" rx="2" /> : null}
    </svg>
  );
}

function priceText(min: number, max: number) {
  return min === max ? formatCurrency(min) : `${formatCurrency(min)}–${formatCurrency(max)}`;
}

type InstantEstimatorProps = {
  /**
   * "always": the mobile estimate bar is always on (the /instant-quote page).
   * "in-view": the bar only shows while the estimator is on screen (embedded on a service page).
   */
  stickyBar?: "always" | "in-view";
};

export function InstantEstimator({ stickyBar = "always" }: InstantEstimatorProps = {}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const barOn = stickyBar === "always" || inView;

  useEffect(() => {
    if (stickyBar !== "in-view") return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [stickyBar]);

  const [selections, setSelections] = useState<EstimateSelections>(initialSelections);
  const estimate = useMemo(() => calculateEstimate(selections), [selections]);
  const hasItems = estimate.lineItems.length > 0;
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (!sheetOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSheetOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  const pile = (["small-misc", "medium-misc", "large-misc"] as PileId[]).find(
    (id) => (selections.items[id] || 0) > 0,
  );

  function choosePile(id: PileId | "none") {
    setSelections((current) => ({
      ...current,
      items: {
        ...current.items,
        "small-misc": id === "small-misc" ? 1 : 0,
        "medium-misc": id === "medium-misc" ? 1 : 0,
        "large-misc": id === "large-misc" ? 1 : 0,
      },
    }));
  }

  function setQty(id: EstimateItemId, qty: number) {
    setSelections((current) => ({
      ...current,
      items: { ...current.items, [id]: Math.max(0, Math.min(20, qty)) },
    }));
  }

  const summary = useMemo(() => {
    const parts = estimate.lineItems.map((line) => {
      const item = estimateItems.find((i) => i.label === line.label);
      const name = (item && (chipLabels[item.id] || piles.find((p) => p.id === item.id)?.label)) || line.label;
      return line.quantity > 1 ? `${name} x${line.quantity}` : name;
    });
    if (selections.access === "curbside") parts.push("curbside");
    if (selections.stairs === "yes") parts.push("stairs");
    if (selections.disassembly) parts.push("needs disassembly");
    return parts.join(", ");
  }, [estimate.lineItems, selections.access, selections.stairs, selections.disassembly]);

  const rangeText = hasItems ? priceText(estimate.totalMin, estimate.totalMax) : null;
  const smsBody = hasItems
    ? `Hi Rain City, I used the instant quote: ${summary}. Estimate ${rangeText}. Here's a photo:`
    : "Hi Rain City, here's a photo of what I need removed:";
  const smsHref = `${company.textHref}?&body=${encodeURIComponent(smsBody)}`;
  // Analytics (components/lead-tracking.tsx): numbers only, never the message body.
  const quoteTrack = {
    "data-quote-text": "",
    ...(hasItems
      ? { "data-estimate-low": String(estimate.totalMin), "data-estimate-high": String(estimate.totalMax) }
      : {}),
  };

  const noteText = hasItems
    ? `Includes the ${formatCurrency(SERVICE_FEE)} service fee and estimated tax. We confirm the final price from your photo.`
    : "Your range updates as you tap. Pickups start at $60.";

  const breakdownList = hasItems ? (
    <ul className="mt-2 grid gap-1">
      {estimate.lineItems.map((line) => (
        <li key={line.label} className="flex justify-between gap-4">
          <span>
            {line.label}
            {line.quantity > 1 ? ` x${line.quantity}` : ""}
          </span>
          <span>{priceText(line.min, line.max)}</span>
        </li>
      ))}
      {estimate.serviceFee ? (
        <li className="flex justify-between gap-4">
          <span>Service fee</span>
          <span>{formatCurrency(estimate.serviceFee.min)}</span>
        </li>
      ) : null}
      {estimate.tax ? (
        <li className="flex justify-between gap-4">
          <span>Estimated tax ({Math.round(estimate.tax.rate * 1000) / 10}%)</span>
          <span>{priceText(estimate.tax.min, estimate.tax.max)}</span>
        </li>
      ) : null}
    </ul>
  ) : null;

  return (
    <div className="mx-auto max-w-3xl" ref={rootRef}>
      <h2 className="q-h">1. How big is the loose pile?</h2>
      <div className="q-load" role="group" aria-label="Loose pile size">
        {piles.map((option) => {
          const item = option.id === "none" ? null : estimateItems.find((i) => i.id === option.id);
          const active = option.id === "none" ? !pile : pile === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className="q-opt"
              aria-pressed={active}
              onClick={() => choosePile(option.id)}
            >
              <PileArt boxes={option.boxes} />
              <span>{option.label}</span>
              <small>{item ? priceText(item.min, item.max) : option.note}</small>
            </button>
          );
        })}
      </div>

      <h2 className="q-h">2. Add specific items</h2>
      <p className="mb-3 text-sm text-muted">Tap to add. Tap + for more than one.</p>
      <ul className="q-chips">
        {chipItems.map((item) => {
          const qty = selections.items[item.id] || 0;
          const label = chipLabels[item.id] || item.label;
          return (
            <li key={item.id} className={`q-chip list-none${qty > 0 ? " on" : ""}`}>
              {qty > 0 ? (
                <>
                  <span>{label}</span>
                  <button type="button" onClick={() => setQty(item.id, qty - 1)} aria-label={`Remove one ${label}`}>
                    −
                  </button>
                  <span className="qty" aria-live="polite">
                    {qty}
                  </span>
                  <button type="button" className="plus" onClick={() => setQty(item.id, qty + 1)} aria-label={`Add another ${label}`}>
                    +
                  </button>
                </>
              ) : (
                <>
                  <button type="button" className="add" onClick={() => setQty(item.id, 1)}>
                    {label}
                  </button>
                  <button type="button" className="plus" onClick={() => setQty(item.id, 1)} aria-label={`Add ${label}`}>
                    +
                  </button>
                </>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm text-muted">
        Hot tub, piano, fridge or something else? Text a photo and we&apos;ll price it.
      </p>

      <h2 className="q-h">3. Anything about the pickup?</h2>
      <div className="q-toggles">
        <label className="q-toggle">
          <input
            type="checkbox"
            checked={selections.access === "curbside"}
            onChange={(e) =>
              setSelections((c) => ({ ...c, access: e.target.checked ? "curbside" : "inside" }))
            }
          />
          <span>
            Curbside pickup
            <small>Saves 10% on items</small>
          </span>
        </label>
        <label className="q-toggle">
          <input
            type="checkbox"
            checked={selections.stairs === "yes"}
            onChange={(e) => setSelections((c) => ({ ...c, stairs: e.target.checked ? "yes" : "none" }))}
          />
          <span>
            Stairs
            <small>Adds $10</small>
          </span>
        </label>
        <label className="q-toggle">
          <input
            type="checkbox"
            checked={selections.disassembly}
            onChange={(e) => setSelections((c) => ({ ...c, disassembly: e.target.checked }))}
          />
          <span>
            Needs taking apart
            <small>Adds $25–$95</small>
          </span>
        </label>
      </div>

      <div className="q-total" aria-live="polite">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Your estimated range</p>
        <p className="range">{rangeText ?? "Tap a pile or items"}</p>
        <p className="mt-1 text-sm text-muted">{noteText}</p>
        {hasItems ? (
          <details className="mt-2 text-sm text-muted">
            <summary className="cursor-pointer font-semibold text-ink">See breakdown</summary>
            {breakdownList}
          </details>
        ) : null}
        <div className="ctas" data-track="quote-card">
          <a className="btn btn-sky" href={smsHref} {...quoteTrack}>
            <CameraIcon />
            Text a photo to lock it in
          </a>
          <a className="btn btn-ghost" href={company.phoneHref}>
            <PhoneIcon />
            Call {company.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Under 1024px: one compact sticky bar instead of the full card. Tapping the range opens the details sheet. */}
      {sheetOpen && barOn ? (
        <div className="q-sheet" id="q-sheet" role="dialog" aria-label="Estimate details" data-track="quote-bar">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Your estimated range</p>
            <button type="button" className="q-sheet-close" onClick={() => setSheetOpen(false)}>
              Close
            </button>
          </div>
          <p className="range">{rangeText ?? "Tap a pile or items"}</p>
          <p className="mt-1 text-sm text-muted">{noteText}</p>
          {hasItems ? <div className="mt-3 text-sm text-muted">{breakdownList}</div> : null}
          <a className="btn btn-ghost mt-4 w-full" href={company.phoneHref}>
            <PhoneIcon />
            Call {company.phoneDisplay}
          </a>
        </div>
      ) : null}
      <div
        className={barOn ? "q-bar q-bar--on" : "q-bar"}
        role="region"
        aria-label="Your estimate"
        data-track="quote-bar"
      >
        <button
          type="button"
          className="q-bar-range"
          aria-expanded={sheetOpen}
          aria-controls="q-sheet"
          onClick={() => setSheetOpen((open) => !open)}
        >
          <small>{sheetOpen ? "Hide details" : hasItems ? "Your range · details" : "Your range"}</small>
          <b aria-live="polite">{rangeText ?? "Tap a pile or items"}</b>
        </button>
        <a className="btn btn-sky" href={smsHref} {...quoteTrack}>
          <CameraIcon />
          Text to lock it in
        </a>
      </div>
    </div>
  );
}
