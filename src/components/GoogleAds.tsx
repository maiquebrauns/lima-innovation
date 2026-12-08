"use client";

import { useEffect } from "react";
import { GOOGLE_ADS_ID, trackConversion } from "@/lib/analytics";

/** The Google tag itself is in the root layout's <head>. This counts every tap on a phone link as a call conversion. */
export function GoogleAds() {
  useEffect(() => {
    if (!GOOGLE_ADS_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (link) trackConversion("call");
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
