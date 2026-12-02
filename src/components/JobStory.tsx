"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { JOB_STORY } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/lib/ui";

/**
 * One real job told as a timeline: start, middle, finish.
 *
 * Desktop: the photo stays pinned on the left and crossfades to the stage you are
 * reading on the right, while a rail fills to show how far along the job is.
 * Mobile: each stage carries its own photo, stacked in order.
 */
export function JobStory() {
  const { title, service, location, steps } = JOB_STORY;
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (!("IntersectionObserver" in window) || els.length === 0) return;
    // The stage crossing the middle band of the viewport is the active one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const progress = steps.length > 1 ? active / (steps.length - 1) : 1;
  const current = steps[active];

  return (
    <section id="job-story" aria-labelledby="job-story-title" className="bg-paper py-20 sm:py-28">
      <div className={container}>
        <SectionHeader
          id="job-story-title"
          title="From bare studs to finished"
          intro={`${title}: one house, photographed by our crew at every stage of the job.`}
          measure={`${steps.length} stages`}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Pinned photo (desktop) */}
          <div className="hidden lg:col-span-7 lg:block">
            <figure className="sticky top-28">
              <div className="relative aspect-[4/5] max-h-[calc(100vh-10rem)] w-full overflow-hidden rounded-[3px] bg-line">
                {steps.map((step, i) => (
                  <Image
                    key={step.src}
                    src={step.src}
                    alt={step.alt}
                    aria-hidden={i !== active}
                    fill
                    sizes="(max-width: 1280px) 58vw, 720px"
                    className={`object-cover transition-opacity duration-500 ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                <span className="absolute left-4 top-4 rounded-[2px] bg-cedar px-3 py-1 text-[13px] font-semibold uppercase tracking-[0.08em] text-paper">
                  {current.phase}
                </span>
                <span className="absolute bottom-4 right-4 rounded-[2px] bg-ink/75 px-3 py-1 text-[13px] font-semibold tabular-nums text-paper">
                  {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
              </div>
              <figcaption className="mt-3 text-sm text-granite">
                {service} · {location}
              </figcaption>
            </figure>
          </div>

          {/* Stages */}
          <div className="relative lg:col-span-5">
            {/* Rail: a dimension line that fills as the job moves along (desktop) */}
            <div aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 hidden w-px bg-line lg:block">
              <div
                className="w-px origin-top bg-cedar transition-transform duration-500 ease-out"
                style={{ height: "100%", transform: `scaleY(${progress})` }}
              />
            </div>

            <ol className="space-y-14 lg:space-y-0">
              {steps.map((step, i) => {
                const newPhase = i === 0 || steps[i - 1].phase !== step.phase;
                const isActive = i === active;
                return (
                  <li
                    key={step.src}
                    ref={(el) => {
                      stepRefs.current[i] = el;
                    }}
                    data-index={i}
                    aria-current={isActive ? "step" : undefined}
                    className="relative lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center lg:pl-12"
                    data-reveal
                  >
                    {/* Rail node */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1/2 hidden h-[23px] w-[23px] -translate-y-1/2 items-center justify-center rounded-full border-2 bg-paper transition-colors duration-300 lg:flex ${
                        i <= active ? "border-cedar" : "border-line"
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full transition-colors duration-300 ${i <= active ? "bg-cedar" : "bg-transparent"}`} />
                    </span>

                    {newPhase ? (
                      <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-cedar">{step.phase}</p>
                    ) : null}

                    {/* Inline photo (mobile) */}
                    <div className="relative mb-5 aspect-[4/5] overflow-hidden rounded-[3px] bg-line lg:hidden">
                      <Image src={step.src} alt={step.alt} fill sizes="100vw" className="object-cover" />
                    </div>

                    <div>
                      <span className="block text-sm font-semibold tabular-nums text-granite">
                        Stage {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3
                        className={`mt-1 font-display text-[clamp(1.625rem,2.6vw,2.125rem)] transition-colors duration-300 ${
                          isActive ? "text-forest" : "text-forest lg:text-granite"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-[46ch] text-pretty text-lg text-granite">{step.body}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
