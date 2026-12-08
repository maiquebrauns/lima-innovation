/**
 * Google Ads settings:
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          the Google tag id; defaults to the account's tag below
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for a sent quote form (optional)
 *   NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL  conversion label for a tap on the phone number (optional)
 * The tag id is public by design (it ships in every page), so it lives in code.
 */
const DEFAULT_GOOGLE_TAG_ID = "G-84WPCS1CBS";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || DEFAULT_GOOGLE_TAG_ID;

const LABELS = {
  lead: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "",
  call: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL ?? "",
} as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackConversion(kind: keyof typeof LABELS): void {
  const label = LABELS[kind];
  if (!GOOGLE_ADS_ID || !label || typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
}
