import React from "react";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { LIMA_CONFIG } from "@/data/content";
import { btnArrow, button, container } from "@/lib/ui";

const POINTS = ["Free on-site estimates", "Written quote before work starts", "Licensed & insured"];

export function HeroSection() {
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <section id="hero" aria-labelledby="hero-title" className="bg-forest pt-[72px] text-paper">
      <div className={`${container} grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16 lg:py-24`}>
        <div className="lg:col-span-6">
          <p data-reveal className="text-sm font-semibold tracking-[0.14em] text-[#e0a77d]">LOVELAND, COLORADO</p>
          <h1 data-reveal data-reveal-delay="80" id="hero-title" className="font-display mt-4 max-w-[15ch] text-[clamp(2.6rem,6vw,4.75rem)]">
            Windows, doors, siding and decks built for Colorado weather.
          </h1>
          <p data-reveal data-reveal-delay="160" className="mt-6 max-w-[46ch] text-pretty text-lg text-paper/85 sm:text-xl">
            Lima Innovations is a local exterior contractor serving Northern Colorado, with careful installs and
            honest, written pricing.
          </p>
          <ul data-reveal data-reveal-delay="240" className="mt-7 space-y-2.5">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px] text-paper/90">
                <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#e0a77d]" strokeWidth={3} />
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal data-reveal-delay="320" className="mt-9 flex flex-wrap gap-3">
            <a href="#quote" className={button("primary", "lg")}>
              Get a free quote
              <ArrowRight aria-hidden="true" className={btnArrow} />
            </a>
            <a href={phoneHref} className={`${button("ghost-light", "lg")} tabular-nums`}>
              <Phone aria-hidden="true" className="h-4 w-4" />
              Call {phone}
            </a>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <figure data-reveal="zoom" data-reveal-delay="150" className="relative ml-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[3px] bg-pine shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
            <Image
              src="/images/house2-3.jpg"
              alt="Dark vertical siding and new entry deck on a Fort Collins home"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
            <figcaption className="absolute right-4 top-4 rounded-[2px] bg-paper px-3 py-1.5 text-[13px] font-semibold text-forest shadow">
              Siding and deck, Fort Collins
            </figcaption>
          </figure>
          <div data-reveal="left" data-reveal-delay="450" className="absolute -bottom-8 left-2 hidden lg:block">
            <div className="relative aspect-[4/5] w-[200px] -rotate-[7deg] overflow-hidden rounded-[3px] border-[6px] border-paper shadow-[0_18px_40px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out hover:-rotate-[3deg] hover:scale-[1.03] motion-reduce:transition-none xl:w-[230px]">
              <Image
                src="/images/door-1.jpg"
                alt="Craftsman double entry doors under a brick arch in Loveland"
                fill
                sizes="230px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
