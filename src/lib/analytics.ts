/**
 * Google Ads settings, all set in the hosting panel:
 *   NEXT_PUBLIC_GOOGLE_ADS_ID          the Google tag id, like AW-123456789 or G-XXXXXXXXXX
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for a sent quote form
 *   NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL  conversion label for a tap on the phone number
 * Without the id, no Google script loads and tracking calls do nothing.
 */
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";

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
