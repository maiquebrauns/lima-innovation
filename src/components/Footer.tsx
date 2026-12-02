import React from "react";
import Link from "next/link";
import { LIMA_CONFIG } from "@/data/content";
import { container } from "@/lib/ui";
import { FooterWordmark } from "@/components/FooterWordmark";

const COMPANY_LINKS = [
  { href: "/#work", label: "Recent jobs" },
  { href: "/#service-area", label: "Service area" },
  { href: "#quote", label: "Get a free quote" },
];


export function Footer() {
  const { legalName, phone, phoneHref, email, emailHref, businessHours, licenseInfo, tagline } = LIMA_CONFIG.company;

  const t = { root: "border-paper/10 bg-ink text-paper", soft: "text-paper/60", link: "text-paper/85 hover:text-paper", strong: "text-paper" };
  const linkClass = `inline-flex min-h-11 items-center underline-offset-4 hover:underline sm:min-h-9 ${t.link}`;

  return (
    <footer className={`flex flex-col border-t pb-[76px] lg:pb-0 ${t.root}`}>
      <div className={`${container} grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4" data-reveal>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Lima Innovations, home">
            <svg className="h-7 w-8 text-cedar" viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 26L16 8L24 18L30 10L38 26" />
              <path d="M12 26L16 20L20 26" />
            </svg>
            <span className="font-display text-[26px] leading-none">Lima Innovations</span>
          </Link>
          <p className={`mt-5 max-w-[34ch] ${t.soft}`}>{tagline}</p>
        </div>

        <nav aria-label="Services" className="lg:col-span-2" data-reveal data-reveal-delay="80">
          <h2 className={`text-sm font-semibold ${t.soft}`}>Services</h2>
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

        <nav aria-label="Company" className="lg:col-span-2" data-reveal data-reveal-delay="160">
          <h2 className={`text-sm font-semibold ${t.soft}`}>Company</h2>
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

        <div className="lg:col-span-4" data-reveal data-reveal-delay="240">
          <h2 className={`text-sm font-semibold ${t.soft}`}>Contact</h2>
          <ul className="mt-3">
            <li>
              <a href={phoneHref} className={`${linkClass} font-display text-[26px] tabular-nums ${t.strong}`}>
                {phone}
              </a>
            </li>
            <li>
              <a href={emailHref} className={`${linkClass} break-all`}>
                {email}
              </a>
            </li>
            <li className={`py-2 ${t.soft}`}>Loveland, Colorado</li>
            <li className={t.soft}>{businessHours}</li>
          </ul>
        </div>
      </div>

      {/* Oversized brand mark: mountain range and name, fading toward the bottom */}
      <div className={`${container} select-none`} aria-hidden="true">
        <div data-reveal="rise">
          <FooterWordmark />
        </div>
      </div>

      <div>
        <div className={`${container} flex flex-col gap-2 py-6 text-sm sm:flex-row sm:justify-between ${t.soft}`}>
          <p>
            &copy; {new Date().getFullYear()} {legalName}
          </p>
          <p className="flex flex-wrap gap-x-4">
            <span>{licenseInfo}</span>
            <Link href="/privacy" className="underline-offset-4 hover:text-paper hover:underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
