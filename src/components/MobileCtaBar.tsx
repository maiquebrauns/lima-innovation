"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";

/**
 * Phone-only bar pinned to the bottom of the screen with the two actions that
 * matter: call now, or ask for a quote. It slides away while the quote form
 * itself is on screen so it never covers the form.
 */
export function MobileCtaBar() {
  const { phoneHref } = LIMA_CONFIG.company;
  const [hidden, setHidden] = useState(false);
  const pathname = usePathname();
  // Same rule as the navbar: these routes carry their own #quote form.
  const hasForm = pathname === "/" || pathname.startsWith("/services");

  useEffect(() => {
    const form = document.getElementById("quote");
    if (!form) return;
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(form);
    return () => {
      io.disconnect();
      setHidden(false);
    };
  }, [pathname]);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_20px_rgba(24,33,30,0.12)] backdrop-blur transition-transform duration-300 ease-out lg:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={hidden || undefined}
    >
      <div className="grid grid-cols-2 gap-3">
        <a
          href={phoneHref}
          tabIndex={hidden ? -1 : undefined}
          className="flex min-h-12 items-center justify-center gap-2 rounded-[3px] border border-forest font-semibold text-forest transition-transform active:scale-[0.97]"
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          Call now
        </a>
        <a
          href={hasForm ? "#quote" : "/#quote"}
          tabIndex={hidden ? -1 : undefined}
          className="flex min-h-12 items-center justify-center rounded-[3px] bg-cedar font-semibold text-paper shadow-[0_2px_0_var(--color-cedar-dark)] transition-transform active:scale-[0.97]"
        >
          Free quote
        </a>
      </div>
    </div>
  );
}
