"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { button, container } from "@/lib/ui";

const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#service-area", label: "Service area" },
];

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 26L16 8L24 18L30 10L38 26" />
      <path d="M12 26L16 20L20 26" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isServicePage = pathname.startsWith("/services/");

  const [overHero, setOverHero] = useState(isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const { phone, phoneHref } = LIMA_CONFIG.company;

  // Transparent over the home hero, solid everywhere else.
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      const hero = document.getElementById("hero");
      const heroEnd = hero ? hero.offsetHeight - window.innerHeight : 40;
      setOverHero(window.scrollY < heroEnd);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  // Header height drives scroll-padding for anchor links.
  useEffect(() => {
    document.documentElement.style.setProperty("--header-h", isServicePage ? "120px" : "72px");
  }, [isServicePage]);

  // Close menus on route change (state adjustment during render).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setServicesOpen(false);
  }

  // Lock page scroll while the mobile menu is open; Escape closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Services disclosure: close on outside click / Escape.
  useEffect(() => {
    if (!servicesOpen) return;
    const onDown = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Smooth in-page scrolling for "#x" and "/#x" links while on the home page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest("a");
      const href = link?.getAttribute("href");
      if (!href) return;
      const isHash = href.startsWith("#") || (href.startsWith("/#") && window.location.pathname === "/");
      if (!isHash) return;
      const el = document.getElementById(href.replace(/^\/?#/, ""));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", href.replace(/^\//, ""));
      setMenuOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Arriving on the home page with a hash from another route.
  useEffect(() => {
    if (!isHome || !window.location.hash) return;
    const id = window.location.hash.slice(1);
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [isHome]);

  const light = isHome && overHero && !menuOpen;
  const linkColor = light ? "text-paper hover:text-paper/75" : "text-forest hover:text-cedar";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          light
            ? "border-b border-transparent bg-gradient-to-b from-forest/70 to-transparent"
            : "border-b border-line bg-paper"
        }`}
      >
        <div className={`${container} flex h-[72px] items-center justify-between gap-6`}>
          <Link
            href="/"
            className={`flex items-center gap-2.5 ${light ? "text-paper" : "text-forest"}`}
            aria-label="Lima Innovations, home"
          >
            <LogoMark className="h-7 w-8 text-cedar" />
            <span className="font-display text-[22px] leading-none">Lima Innovations</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onClick={() => setServicesOpen((v) => !v)}
                className={`flex min-h-11 items-center gap-1 px-3 text-[15px] font-semibold transition-colors ${linkColor}`}
              >
                Services
                <ChevronDown
                  aria-hidden="true"
                  className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="services-menu"
                hidden={!servicesOpen}
                className="absolute left-0 top-full w-72 pt-2"
              >
                <ul className="border border-line bg-paper p-2 shadow-[0_12px_32px_rgba(24,33,30,0.14)]">
                  {LIMA_CONFIG.services.map((s) => (
                    <li key={s.id}>
                      <Link
                        href={`/services/${s.id}`}
                        className="block px-3 py-2.5 hover:bg-snow"
                        aria-current={pathname === `/services/${s.id}` ? "page" : undefined}
                      >
                        <span className="block font-semibold text-forest">{s.title}</span>
                        <span className="block text-sm text-granite">{s.categoryTag}</span>
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-line pt-1">
                    <Link href="/services" className="block px-3 py-2.5 text-sm font-semibold text-cedar hover:bg-snow">
                      All services
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex min-h-11 items-center px-3 text-[15px] font-semibold transition-colors ${linkColor}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <a href={phoneHref} className={`flex min-h-11 items-center gap-2 font-semibold tabular-nums transition-colors ${linkColor}`}>
              <Phone aria-hidden="true" className="h-4 w-4 text-cedar" />
              {phone}
            </a>
            <Link href="/#quote" className={button("primary")}>
              Get a free quote
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-1 lg:hidden">
            <a
              href={phoneHref}
              aria-label={`Call ${phone}`}
              className={`flex h-11 w-11 items-center justify-center ${light ? "text-paper" : "text-forest"}`}
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex h-11 w-11 items-center justify-center ${light ? "text-paper" : "text-forest"}`}
            >
              {menuOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Service switcher on service pages */}
        {isServicePage && (
          <nav aria-label="Services" className="border-t border-line bg-paper">
            <div className={`${container} no-scrollbar flex h-12 items-center gap-1 overflow-x-auto`}>
              {LIMA_CONFIG.services.map((s) => {
                const active = pathname === `/services/${s.id}`;
                return (
                  <Link
                    key={s.id}
                    href={`/services/${s.id}`}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-12 shrink-0 items-center px-3 text-[15px] font-semibold transition-colors ${
                      active ? "text-forest" : "text-granite hover:text-forest"
                    }`}
                  >
                    {s.title}
                    {active && <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-[3px] bg-cedar" />}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Mobile menu sheet */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto overscroll-contain bg-paper lg:hidden"
      >
        <nav aria-label="Mobile" className={`${container} flex min-h-full flex-col py-6`}>
          <p className="text-sm font-semibold text-granite">Services</p>
          <ul className="mt-2 border-t border-line">
            {LIMA_CONFIG.services.map((s) => (
              <li key={s.id} className="border-b border-line">
                <Link href={`/services/${s.id}`} className="flex min-h-14 items-center justify-between font-display text-[28px] text-forest">
                  {s.title}
                  <span className="text-sm font-normal text-granite [font-stretch:100%]">{s.categoryTag}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="flex min-h-12 items-center text-lg font-semibold text-forest">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link href="/#quote" className={`${button("primary", "lg")} w-full`}>
              Get a free quote
            </Link>
            <a href={phoneHref} className={`${button("secondary", "lg")} w-full tabular-nums`}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call {phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
