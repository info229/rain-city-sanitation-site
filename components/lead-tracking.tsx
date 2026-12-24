"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string | number>) => void;

/**
 * Sends GA4 lead events for call, text and email link taps.
 * Only sends a short link location (from data-track) and the page path.
 * Never sends phone numbers, message bodies or other personal info.
 * Does nothing when gtag is not loaded (development, blockers).
 */
export function LeadTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (typeof gtag !== "function") return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!link) return;

      const href = (link.getAttribute("href") || "").trim().toLowerCase();
      let name: string | null = null;
      if (href.startsWith("tel:")) name = "click_call";
      else if (href.startsWith("sms:")) name = "click_text";
      else if (href.startsWith("mailto:")) name = "click_email";
      if (!name) return;

      const location = (link.closest("[data-track]")?.getAttribute("data-track") || "other").slice(0, 40);
      gtag("event", name, { link_location: location, page_path: window.location.pathname });

      if (name === "click_text" && link.hasAttribute("data-quote-text")) {
        const low = Number(link.getAttribute("data-estimate-low"));
        const high = Number(link.getAttribute("data-estimate-high"));
        const params: Record<string, number> = {};
        if (Number.isFinite(low) && low > 0) params.estimate_low = low;
        if (Number.isFinite(high) && high > 0) params.estimate_high = high;
        gtag("event", "quote_text", params);
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
