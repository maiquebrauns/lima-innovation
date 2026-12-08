"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2, Mail, Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { QuoteData, QuoteErrors, SERVICE_OPTIONS, sendQuote, validateQuote } from "@/lib/quote";
import { btnArrow, button, container } from "@/lib/ui";
import { trackConversion } from "@/lib/analytics";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

interface QuoteFormProps {
  defaultService?: string;
  id?: string;
  title?: string;
}

const FIELD_ORDER: (keyof QuoteData)[] = ["name", "phone", "email", "service", "city", "message"];

const inputBase =
  "mt-1.5 block w-full rounded-[2px] border bg-paper px-3.5 py-3 text-[16px] text-ink placeholder:text-granite/70 " +
  "transition-[border-color,box-shadow] duration-150 focus:border-forest focus:outline-none focus:ring-2 focus:ring-cedar/40";

export function QuoteForm({ defaultService = "windows", id = "quote", title = "Get a free quote" }: QuoteFormProps) {
  const { phone, phoneHref, email, emailHref, businessHours } = LIMA_CONFIG.company;
  const empty: QuoteData = { name: "", phone: "", email: "", service: defaultService, city: "", message: "" };

  const [data, setData] = useState<QuoteData>(empty);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [cityFromMap, setCityFromMap] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const botRef = useRef<HTMLInputElement>(null);

  // The service-area map can prefill the town.
  useEffect(() => {
    const onSelect = (e: Event) => {
      const city = (e as CustomEvent<{ city?: string }>).detail?.city;
      if (!city) return;
      setData((d) => ({ ...d, city }));
      setCityFromMap(true);
    };
    const onService = (e: Event) => {
      const service = (e as CustomEvent<{ service?: string }>).detail?.service;
      if (service) setData((d) => ({ ...d, service }));
    };
    window.addEventListener("lima:select-city", onSelect);
    window.addEventListener("lima:select-service", onService);
    return () => {
      window.removeEventListener("lima:select-city", onSelect);
      window.removeEventListener("lima:select-service", onService);
    };
  }, []);

  const update = (field: keyof QuoteData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setData((d) => ({ ...d, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    if (field === "city") setCityFromMap(false);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validateQuote(data);
    setErrors(found);
    const first = FIELD_ORDER.find((f) => found[f]);
    if (first) {
      (formRef.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const result = await sendQuote(data, botRef.current?.value ?? "");
      setStatus(result);
      if (result === "sent" && !botRef.current?.value) {
        trackConversion("lead");
        // Google Ads counts a visit to /thank-you as a quote request.
        // A full page load (not a client-side route change) makes sure the Google tag records it.
        window.location.assign("/thank-you");
      }
    } catch {
      setStatus("error");
    }
  };

  const fieldProps = (field: keyof QuoteData) => ({
    id: `quote-${field}`,
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `quote-${field}-error` : undefined,
    className: `${inputBase} ${errors[field] ? "border-error" : "border-line"}`,
  });

  const errorText = (field: keyof QuoteData) =>
    errors[field] ? (
      <p id={`quote-${field}-error`} className="mt-1.5 text-sm font-medium text-error">
        {errors[field]}
      </p>
    ) : null;

  const firstName = data.name.trim().split(/\s+/)[0];

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-forest py-20 text-paper sm:py-28">
      <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <div className="lg:col-span-5" data-reveal="left">
          <h2 id={`${id}-title`} className="font-display text-[clamp(2.375rem,5vw,3.75rem)]">
            {title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-pretty text-lg text-paper/85">
            Tell us a little about your project. We call back within one business day to set up a free on-site
            estimate.
          </p>
          <dl className="mt-10 space-y-6 border-t border-paper/25 pt-8">
            <div>
              <dt className="text-sm font-semibold text-paper/70">Call or text</dt>
              <dd>
                <a href={phoneHref} className="font-display mt-1 inline-flex items-center gap-2 text-[30px] tabular-nums hover:text-paper/80">
                  <Phone aria-hidden="true" className="h-5 w-5 text-cedar" />
                  {phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-paper/70">Email</dt>
              <dd>
                <a href={emailHref} className="mt-1 inline-flex items-center gap-2 break-all text-lg underline decoration-paper/40 underline-offset-4 hover:decoration-paper">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-cedar" />
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-paper/70">Hours</dt>
              <dd className="mt-1 text-lg">{businessHours}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-paper p-6 text-ink sm:p-10 lg:col-span-7" data-reveal="right" data-reveal-delay="120">
          <div aria-live="polite" role="status">
            {status === "sent" && (
              <div className="py-6">
                <p className="font-display text-[34px] text-forest">Thanks{firstName ? `, ${firstName}` : ""}.</p>
                <p className="mt-3 max-w-[48ch] text-granite">
                  We got your request and will call you within one business day. Need us sooner? Call{" "}
                  <a href={phoneHref} className="font-semibold text-forest underline decoration-cedar underline-offset-4">
                    {phone}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setData(empty);
                    setStatus("idle");
                  }}
                  className={`${button("secondary")} mt-8`}
                >
                  Send another request
                </button>
              </div>
            )}
            {status === "mailto" && (
              <p className="mb-6 border-l-[3px] border-cedar bg-snow px-4 py-3 text-[16px]">
                Your email app should open with your request filled in. Press send there to reach us. If nothing opened,
                call{" "}
                <a href={phoneHref} className="font-semibold text-forest underline decoration-cedar underline-offset-4">
                  {phone}
                </a>
                .
              </p>
            )}
            {status === "error" && (
              <p className="mb-6 border-l-[3px] border-error bg-snow px-4 py-3 text-[16px]">
                We couldn&rsquo;t send your request. Try again, or call{" "}
                <a href={phoneHref} className="font-semibold text-forest underline decoration-cedar underline-offset-4">
                  {phone}
                </a>
                .
              </p>
            )}
          </div>

          {status !== "sent" && (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="quote-name" className="text-[15px] font-semibold text-forest">
                  Name
                </label>
                <input {...fieldProps("name")} type="text" autoComplete="name" value={data.name} onChange={update("name")} />
                {errorText("name")}
              </div>
              <div>
                <label htmlFor="quote-phone" className="text-[15px] font-semibold text-forest">
                  Phone
                </label>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="(970) 555-0123"
                  value={data.phone}
                  onChange={update("phone")}
                />
                {errorText("phone")}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quote-email" className="text-[15px] font-semibold text-forest">
                  Email
                </label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="name@example.com"
                  value={data.email}
                  onChange={update("email")}
                />
                {errorText("email")}
              </div>
              <div>
                <label htmlFor="quote-service" className="text-[15px] font-semibold text-forest">
                  Service
                </label>
                <select {...fieldProps("service")} value={data.service} onChange={update("service")}>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="quote-city" className="text-[15px] font-semibold text-forest">
                  Town <span className="font-normal text-granite">(optional)</span>
                </label>
                <input
                  {...fieldProps("city")}
                  type="text"
                  autoComplete="address-level2"
                  placeholder="Loveland, Fort Collins, Windsor…"
                  value={data.city}
                  onChange={update("city")}
                  className={`${inputBase} ${cityFromMap ? "border-cedar bg-snow" : "border-line"}`}
                />
                {cityFromMap && <p className="mt-1.5 text-sm text-granite">Filled in from the map.</p>}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="quote-message" className="text-[15px] font-semibold text-forest">
                  Project details <span className="font-normal text-granite">(optional)</span>
                </label>
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  placeholder="How many windows, what kind of siding, when you'd like to start…"
                  value={data.message}
                  onChange={update("message")}
                  className={`${inputBase} border-line resize-y`}
                />
              </div>

              {/* Honeypot: hidden from people, tempting to bots */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
                <label htmlFor="quote-botcheck">Leave this field empty</label>
                <input ref={botRef} id="quote-botcheck" name="botcheck" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === "sending"} className={`${button("primary", "lg")} w-full sm:w-auto`}>
                  {status === "sending" ? (
                    <>
                      <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Request my free quote
                      <ArrowRight aria-hidden="true" className={btnArrow} />
                    </>
                  )}
                </button>
                <p className="text-sm text-granite">We only use your details to reply to this request.</p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
