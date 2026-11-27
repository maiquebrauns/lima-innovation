import React from "react";
import { BEFORE_AFTER, BeforeAfterItem } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BeforeAfter } from "@/components/BeforeAfter";
import { container } from "@/lib/ui";

interface BeforeAfterSectionProps {
  items?: BeforeAfterItem[];
  title?: string;
  intro?: string;
  className?: string;
}

export function BeforeAfterSection({
  items = BEFORE_AFTER,
  title = "Before and after",
  intro = "Drag the handle to see the same spot before and after our crew finished.",
  className = "bg-paper",
}: BeforeAfterSectionProps) {
  if (items.length === 0) return null;
  const single = items.length === 1;

  return (
    <section id="before-after" aria-labelledby="before-after-title" className={`${className} py-20 sm:py-28`}>
      <div className={container}>
        <SectionHeader
          id="before-after-title"
          title={title}
          intro={intro}
          measure={`${items.length} ${single ? "project" : "projects"}`}
        />
        <ul className={`mx-auto grid gap-10 ${single ? "max-w-2xl" : "max-w-5xl md:grid-cols-2 lg:gap-12"}`}>
          {items.map((item, i) => (
            <li key={item.before} data-reveal data-reveal-delay={String(i * 120)}>
              <figure>
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  beforeAlt={item.beforeAlt}
                  afterAlt={item.afterAlt}
                  label={item.title}
                  aspect="aspect-square"
                  position={item.position}
                  sizes={single ? "(max-width: 768px) 100vw, 672px" : "(max-width: 768px) 100vw, 496px"}
                />
                <figcaption className="mt-4">
                  <span className="block font-display text-[24px] text-forest">{item.title}</span>
                  <span className="mt-1 block max-w-[52ch] text-[16px] text-granite">{item.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
