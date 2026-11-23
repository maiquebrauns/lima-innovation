import React from "react";
import Link from "next/link";
import { LIMA_CONFIG } from "@/data/content";
import { container } from "@/lib/ui";

const COMPANY_LINKS = [
  { href: "/#work", label: "Recent jobs" },
  { href: "/#projects", label: "Projects" },
  { href: "/#process", label: "How it works" },
  { href: "/#service-area", label: "Service area" },
  { href: "/#quote", label: "Get a free quote" },
];

const linkClass = "inline-flex min-h-11 items-center text-paper/85 underline-offset-4 hover:text-paper hover:underline sm:min-h-9";

export function Footer() {
  const { legalName, phone, phoneHref, email, emailHref, businessHours, licenseInfo, tagline } = LIMA_CONFIG.company;

  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className={`${container} grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Lima Innovations, home">
            <svg className="h-7 w-8 text-cedar" viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 26L16 8L24 18L30 10L38 26" />
              <path d="M12 26L16 20L20 26" />
            </svg>
            <span className="font-display text-[26px] leading-none">Lima Innovations</span>
          </Link>
          <p className="mt-5 max-w-[34ch] text-paper/75">{tagline}</p>
        </div>

        <nav aria-label="Services" className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-paper/60">Services</h2>
          <ul className="mt-3">
            {LIMA_CONFIG.services.map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.id}`} className={linkClass}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="text-sm font-semibold text-paper/60">Company</h2>
          <ul className="mt-3">
            {COMPANY_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-sm font-semibold text-paper/60">Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={phoneHref} className={`${linkClass} font-display text-[26px] tabular-nums text-paper`}>
                {phone}
              </a>
            </li>
            <li>
              <a href={emailHref} className={`${linkClass} break-all`}>
                {email}
              </a>
            </li>
            <li className="py-2 text-paper/75">Loveland, Colorado</li>
            <li className="text-paper/75">{businessHours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className={`${container} flex flex-col gap-2 py-6 text-sm text-paper/60 sm:flex-row sm:justify-between`}>
          <p>
            &copy; {new Date().getFullYear()} {legalName}
          </p>
          <p>{licenseInfo}</p>
        </div>
      </div>
    </footer>
  );
}
