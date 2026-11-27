import React from "react";
import { ArrowRight, Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { btnArrow, button, container } from "@/lib/ui";
import { cn } from "@/lib/utils";

interface CtaBandProps {
  title?: string;
  body?: string;
}

/** A short, high-contrast "ready to start?" strip between content sections. */
export function CtaBand({
  title = "Ready for a free estimate?",
  body = "We come out, measure, and give you a written price. No pressure, no obligation.",
}: CtaBandProps) {
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <section aria-label="Get a free estimate" className="bg-cedar text-paper">
      <div className={`${container} flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:gap-10`}>
        <div data-reveal>
          <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)]">{title}</h2>
          <p className="mt-2 max-w-[52ch] text-lg text-paper/90">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3" data-reveal data-reveal-delay="120">
          <a
            href="#quote"
            className={cn(
              button("primary", "lg"),
              "bg-paper text-forest shadow-[0_2px_0_rgba(0,0,0,0.2)] hover:bg-snow hover:shadow-[0_10px_24px_-6px_rgba(0,0,0,0.35)]",
            )}
          >
            Get my free quote
            <ArrowRight aria-hidden="true" className={btnArrow} />
          </a>
          <a href={phoneHref} className={`${button("ghost-light", "lg")} tabular-nums`}>
            <Phone aria-hidden="true" className="h-4 w-4" />
            {phone}
          </a>
        </div>
      </div>
    </section>
  );
}
