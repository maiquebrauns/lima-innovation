import React from "react";
import { DimensionLine } from "@/components/ui/DimensionLine";

interface SectionHeaderProps {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  /** Measurement shown on the dimension line, e.g. "12 recent jobs". */
  measure: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  /** Optional element aligned to the right of the title (filters, links). */
  aside?: React.ReactNode;
}

export function SectionHeader({
  id,
  title,
  intro,
  measure,
  tone = "dark",
  as: Heading = "h2",
  aside,
}: SectionHeaderProps) {
  const titleColor = tone === "dark" ? "text-forest" : "text-paper";
  const introColor = tone === "dark" ? "text-granite" : "text-paper/80";

  return (
    <header className="mb-10 sm:mb-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl" data-reveal>
          <Heading
            id={id}
            className={`font-display text-[clamp(2.125rem,4.5vw,3.375rem)] ${titleColor}`}
          >
            {title}
          </Heading>
          {intro ? (
            <p className={`mt-4 max-w-[60ch] text-pretty text-lg ${introColor}`}>{intro}</p>
          ) : null}
        </div>
        {aside ? (
          <div className="shrink-0" data-reveal data-reveal-delay="120">
            {aside}
          </div>
        ) : null}
      </div>
      <div data-reveal="fade" data-reveal-delay="200">
        <DimensionLine label={measure} tone={tone} className="mt-8" />
      </div>
    </header>
  );
}
