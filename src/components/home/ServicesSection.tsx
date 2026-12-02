import React from "react";
import Image from "next/image";
import Link from "next/link";
import { LIMA_CONFIG, ServiceId } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowRight } from "lucide-react";
import { QuoteLink } from "@/components/QuoteLink";
import { btnArrow, button, container } from "@/lib/ui";

const SERVICE_IMAGES: Record<ServiceId, { src: string; position?: string }> = {
  windows: { src: "/images/house3-1.jpg", position: "50% 40%" },
  doors: { src: "/images/door-1.jpg", position: "50% 60%" },
  siding: { src: "/assets/images/siding-nova.jpg", position: "50% 55%" },
  decks: { src: "/images/jobs/decks-08.jpg", position: "50% 65%" },
};

interface ServicesSectionProps {
  as?: "h1" | "h2";
  title?: string;
}

export function ServicesSection({ as = "h2", title = "What we install" }: ServicesSectionProps) {
  const ItemHeading = as === "h1" ? "h2" : "h3";

  return (
    <section id="services" aria-labelledby="services-title" className="bg-snow py-20 sm:py-28">
      <div className={container}>
        <SectionHeader
          id="services-title"
          as={as}
          title={title}
          intro="Four exterior trades from one local company. Every job starts with an on-site measure and a written quote."
          measure={`${LIMA_CONFIG.services.length} services`}
        />

        <ul className="divide-y divide-line">
          {LIMA_CONFIG.services.map((service, i) => {
            const img = SERVICE_IMAGES[service.id as ServiceId];
            const name = service.title.toLowerCase();
            return (
              <li key={service.id} className="grid gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-14">
                <Link
                  href={`/services/${service.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  data-reveal={i % 2 ? "right" : "left"}
                  className={`group relative block aspect-[5/4] overflow-hidden rounded-[3px] bg-line lg:col-span-7 ${i % 2 ? "lg:order-last" : ""}`}
                >
                  <Image
                    src={img.src}
                    alt={service.altText}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{ objectPosition: img.position ?? "50% 50%" }}
                  />
                </Link>
                <div className="flex flex-col justify-center lg:col-span-5" data-reveal data-reveal-delay="120">
                  <p className="text-sm font-semibold text-cedar">{service.categoryTag}</p>
                  <ItemHeading className="font-display mt-2 text-[clamp(2.25rem,4vw,3rem)] text-forest">
                    {service.title}
                  </ItemHeading>
                  <p className="mt-4 max-w-[52ch] text-pretty text-granite">{service.fullDesc}</p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[16px] text-ink">
                        <span aria-hidden="true" className="mt-[11px] h-px w-4 shrink-0 bg-cedar" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <QuoteLink service={service.id} className={button("primary")}>
                      Get a free {name} quote
                      <ArrowRight aria-hidden="true" className={btnArrow} />
                    </QuoteLink>
                    <Link href={`/services/${service.id}`} className={button("secondary")}>
                      More about {name}
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
