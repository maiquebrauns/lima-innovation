import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { btnArrow, button, container } from "@/lib/ui";

// The quote form sends people here after a successful request.
// Google Ads counts a visit to this page as a quote conversion.
export const metadata: Metadata = {
  title: "Request received | Lima Innovations",
  description: "We got your quote request and will call you within one business day.",
  alternates: { canonical: "/thank-you" },
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  const { phone, phoneHref, businessHours } = LIMA_CONFIG.company;

  return (
    <div className="bg-paper pt-[72px]">
      <section className={`${container} max-w-[760px] py-20 text-ink sm:py-28`}>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-cedar">Request received</p>
        <h1 className="font-display mt-4 text-[clamp(2.375rem,5vw,3.75rem)] leading-tight text-forest">
          Thanks. We got your request.
        </h1>
        <p className="mt-6 max-w-[52ch] text-pretty text-lg text-granite">
          We call back within one business day to set up your free on-site estimate. Hours: {businessHours}.
        </p>

        <div className="mt-10 border-t border-line pt-8">
          <p className="text-[15px] font-semibold text-forest">Need us sooner? Call or text</p>
          <a
            href={phoneHref}
            className="font-display mt-2 inline-flex items-center gap-2 text-[30px] tabular-nums text-forest hover:text-cedar"
          >
            <Phone aria-hidden="true" className="h-5 w-5 text-cedar" />
            {phone}
          </a>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className={button("primary", "lg")}>
            Back to the home page
            <ArrowRight aria-hidden="true" className={btnArrow} />
          </Link>
          <Link href="/services" className={button("secondary", "lg")}>
            See our services
          </Link>
        </div>
      </section>
    </div>
  );
}
