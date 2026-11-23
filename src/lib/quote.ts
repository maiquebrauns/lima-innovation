import { LIMA_CONFIG } from "@/data/content";

export interface QuoteData {
  name: string;
  phone: string;
  email: string;
  service: string;
  city: string;
  message: string;
}

export type QuoteErrors = Partial<Record<keyof QuoteData, string>>;

export const SERVICE_OPTIONS = [
  { value: "windows", label: "Windows" },
  { value: "doors", label: "Doors" },
  { value: "siding", label: "Siding" },
  { value: "decks", label: "Decks" },
  { value: "multiple", label: "More than one" },
] as const;

export function serviceLabel(value: string): string {
  return SERVICE_OPTIONS.find((o) => o.value === value)?.label ?? value;
}

export function validateQuote(d: QuoteData): QuoteErrors {
  const errors: QuoteErrors = {};
  if (!d.name.trim()) errors.name = "Enter your name so we know who to ask for.";
  if (d.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a phone number with area code, like (970) 555-0123.";
  const email = d.email.trim();
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Check the email address, it should look like name@example.com.";
  return errors;
}

export function buildMailto(d: QuoteData, to: string): string {
  const where = d.city.trim() || "Northern Colorado";
  const subject = `Quote request: ${serviceLabel(d.service)} in ${where}`;
  const body = [
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Service: ${serviceLabel(d.service)}`,
    `City: ${where}`,
    `Notes: ${d.message || "-"}`,
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Sends the request through Web3Forms when NEXT_PUBLIC_WEB3FORMS_KEY is set.
 * Without a key, opens the visitor's email app with the request prefilled.
 * Throws when the online submission fails.
 */
export async function sendQuote(d: QuoteData, botcheck = ""): Promise<"sent" | "mailto"> {
  if (botcheck) return "sent"; // honeypot filled: silently drop

  const key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!key) {
    window.location.href = buildMailto(d, LIMA_CONFIG.company.email);
    return "mailto";
  }

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: key,
      subject: `Quote request: ${serviceLabel(d.service)} in ${d.city.trim() || "Northern Colorado"}`,
      from_name: "Lima Innovations website",
      name: d.name,
      phone: d.phone,
      email: d.email,
      service: serviceLabel(d.service),
      city: d.city,
      message: d.message,
      botcheck: "",
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { success?: boolean };
  if (!res.ok || !json.success) throw new Error("Quote submission failed");
  return "sent";
}
