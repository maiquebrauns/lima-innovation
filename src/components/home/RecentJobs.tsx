"use client";

import React, { useState } from "react";
import Image from "next/image";
import { RECENT_JOBS, ServiceId } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { container } from "@/lib/ui";

type Filter = "all" | ServiceId;

const SINGULAR: Record<ServiceId, string> = {
  windows: "window",
  doors: "door",
  siding: "siding",
  decks: "deck",
};

const LABELS: Record<ServiceId, string> = {
  windows: "Windows",
  doors: "Doors",
  siding: "Siding",
  decks: "Decks",
};

export function RecentJobs() {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = RECENT_JOBS.reduce<Partial<Record<ServiceId, number>>>((acc, j) => {
    acc[j.service] = (acc[j.service] ?? 0) + 1;
    return acc;
  }, {});
  const available = (Object.keys(LABELS) as ServiceId[]).filter((id) => counts[id]);

  const jobs = filter === "all" ? RECENT_JOBS : RECENT_JOBS.filter((j) => j.service === filter);
  const measure =
    filter === "all"
      ? `${jobs.length} recent jobs`
      : `${jobs.length} ${SINGULAR[filter]} ${jobs.length === 1 ? "job" : "jobs"}`;

  const filters = (
    <div role="group" aria-label="Filter jobs by service" className="flex flex-wrap gap-2">
      {(["all", ...available] as Filter[]).map((f) => {
        const active = filter === f;
        return (
          <button
            key={f}
            type="button"
            aria-pressed={active}
            onClick={() => setFilter(f)}
            className={`min-h-11 rounded-[3px] border px-4 text-[15px] font-semibold transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.96] motion-reduce:active:scale-100 ${
              active ? "border-forest bg-forest text-paper" : "border-line bg-paper text-forest hover:border-forest"
            }`}
          >
            {f === "all" ? "All" : LABELS[f]}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="work" aria-labelledby="work-title" className="bg-paper py-20 sm:py-28">
      <div className={container}>
        <SectionHeader
          id="work-title"
          title="Recent jobs"
          intro="Photos from real Lima Innovations job sites around Northern Colorado."
          measure={measure}
          aside={filters}
        />

        <p role="status" className="sr-only">{measure}</p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
          {jobs.map((job, i) => (
            <li key={job.id} data-reveal data-reveal-delay={String((i % 4) * 80)}>
              <figure>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[3px] bg-line">
                  <Image
                    src={job.src}
                    alt={job.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="mt-3">
                  <span className="block font-semibold leading-snug text-forest">{job.title}</span>
                  <span className="block text-sm text-granite">{job.location}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
