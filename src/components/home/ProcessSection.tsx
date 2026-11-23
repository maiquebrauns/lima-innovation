import React from "react";
import { PROCESS_STEPS } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/lib/ui";

export function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-forest py-20 text-paper sm:py-28">
      <div className={container}>
        <SectionHeader
          id="process-title"
          title="How a project works"
          intro="No pressure and no surprises. You know the price and the plan before any work starts."
          measure={`${PROCESS_STEPS.length} steps`}
          tone="light"
        />
        <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.title} className="relative border-l border-paper/30 pl-6 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-8">
              <span aria-hidden="true" className="absolute -left-[5px] top-0 h-[9px] w-[9px] bg-cedar lg:-top-[5px] lg:left-0" />
              <span className="font-display block text-[56px] leading-none text-paper/90">{i + 1}</span>
              <h3 className="font-display mt-4 text-[26px] text-paper">{step.title}</h3>
              <p className="mt-3 max-w-[36ch] text-[16px] text-paper/80">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
