import React from "react";
import Image from "next/image";
import { ArrowRight, Check, Phone } from "lucide-react";
import { BEFORE_AFTER, LIMA_CONFIG, SERVICE_GALLERY_IMAGES, ServiceItem } from "@/data/content";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { btnArrow, button, container } from "@/lib/ui";

interface ServiceDetailExperienceProps {
  service: ServiceItem;
}

export function ServiceDetailExperience({ service }: ServiceDetailExperienceProps) {
  const name = service.title.toLowerCase();
  const gallery = SERVICE_GALLERY_IMAGES[service.id] ?? [];
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <div className="pt-[120px]">
      {/* Intro */}
      <section aria-labelledby="service-title" className="bg-snow py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-7" data-reveal>
            <p className="text-sm font-semibold text-cedar">{service.categoryTag}</p>
            <h1 id="service-title" className="font-display mt-2 text-[clamp(3rem,8vw,6rem)] text-forest">
              {service.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-pretty text-lg text-granite sm:text-xl">{service.fullDesc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className={button("primary", "lg")}>
                Get a free {name} quote
                <ArrowRight aria-hidden="true" className={btnArrow} />
              </a>
              <a href={phoneHref} className={`${button("secondary", "lg")} tabular-nums`}>
                <Phone aria-hidden="true" className="h-4 w-4" />
                Call {phone}
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-semibold text-forest">
              {["Free on-site estimate", "Written quote", "Licensed & insured"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <Check aria-hidden="true" className="h-4 w-4 text-cedar" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:pt-10" data-reveal data-reveal-delay="150">
            <h2 className="text-sm font-semibold text-granite">What&rsquo;s included</h2>
            <ul className="mt-3 border-t border-forest/40">
              {service.highlights.map((h) => (
                <li key={h} className="flex gap-3 border-b border-line py-4 text-[17px] text-ink">
                  <span aria-hidden="true" className="mt-[13px] h-px w-4 shrink-0 bg-cedar" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BeforeAfterSection
        items={BEFORE_AFTER.filter((b) => b.service === service.id)}
        intro={`Drag the handle to compare: a real ${name} job, before and after.`}
      />

      {/* Gallery */}
      {gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="bg-snow py-20 sm:py-28">
          <div className={container}>
            <SectionHeader id="gallery-title" title={`${service.title} work`} measure={`${gallery.length} photos`} />
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item, i) => (
                <li key={item.id} data-reveal data-reveal-delay={String((i % 3) * 100)}>
                  <figure>
                    <div className="group relative aspect-[3/2] overflow-hidden rounded-[3px] bg-line">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <figcaption className="mt-3">
                      <span className="block font-semibold text-forest">{item.title}</span>
                      <span className="block text-sm text-granite">{item.location}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <QuoteForm defaultService={service.id} title={`Get a free ${name} quote`} />
    </div>
  );
}
