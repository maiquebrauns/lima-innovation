import React from "react";
import { LIMA_CONFIG } from "@/data/content";
import { Stamp } from "@/components/ui/Stamp";
import { container } from "@/lib/ui";

export function TrustStrip() {
  const towns = LIMA_CONFIG.serviceAreas.map((a) => a.city).join(", ");

  return (
    <section aria-label="About Lima Innovations" className="bg-pine text-paper">
      <div className={`${container} grid items-center gap-10 py-12 md:grid-cols-[auto_1fr] md:gap-14`}>
        <Stamp lines={["Licensed & insured", "Loveland, Colorado"]} />
        <dl className="grid gap-8 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-semibold text-paper/70">Estimates</dt>
            <dd className="font-display mt-1 text-[28px] leading-tight">Free and on site</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-paper/70">We install</dt>
            <dd className="font-display mt-1 text-[28px] leading-tight">Windows, doors, siding and decks</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-paper/70">We serve</dt>
            <dd className="mt-1.5 text-[17px] leading-snug text-paper/90">{towns} and nearby</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
