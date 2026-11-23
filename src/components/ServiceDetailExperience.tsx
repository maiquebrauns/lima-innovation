import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { LIMA_CONFIG, SERVICE_GALLERY_IMAGES, ServiceItem } from "@/data/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ScrollVideoStage } from "@/components/ScrollVideoStage";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { QuoteForm } from "@/components/QuoteForm";
import { button, container } from "@/lib/ui";

interface ServiceDetailExperienceProps {
  service: ServiceItem;
}

export function ServiceDetailExperience({ service }: ServiceDetailExperienceProps) {
  const name = service.title.toLowerCase();
  const gallery = SERVICE_GALLERY_IMAGES[service.id] ?? [];
  const related = LIMA_CONFIG.projects.filter((p) => p.category === service.id);
  const steps = service.roadmap ?? [];
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <div className="pt-[120px]">
      {/* Intro */}
      <section aria-labelledby="service-title" className="bg-snow py-16 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-cedar">{service.categoryTag}</p>
            <h1 id="service-title" className="font-display mt-2 text-[clamp(3rem,8vw,6rem)] text-forest">
              {service.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-pretty text-lg text-granite sm:text-xl">{service.fullDesc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#quote" className={button("primary", "lg")}>
                Get a free {name} quote
              </Link>
              <a href={phoneHref} className={`${button("secondary", "lg")} tabular-nums`}>
                <Phone aria-hidden="true" className="h-4 w-4" />
                Call {phone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-10">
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

      {/* Installation footage */}
      {service.videoUrl && steps.length > 0 && (
        <ScrollVideoStage
          src={service.videoUrl}
          mobileSrc={service.mobileVideoUrl}
          poster={service.videoPoster}
          steps={steps}
          topOffset={120}
          label={`${service.title} installation footage`}
        />
      )}

      {/* Process as a readable list (also the reduced-motion content) */}
      {steps.length > 0 && (
        <section aria-labelledby="install-title" className="bg-paper py-20 sm:py-28">
          <div className={container}>
            <SectionHeader id="install-title" title={`How we install ${name}`} measure={`${steps.length} stages`} />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-forest/40 pt-6">
                  <span className="font-display block text-[48px] leading-none text-cedar">{i + 1}</span>
                  <h3 className="font-display mt-4 text-[24px] text-forest">{s.title}</h3>
                  <p className="mt-3 text-[16px] text-granite">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section aria-labelledby="gallery-title" className="bg-snow py-20 sm:py-28">
          <div className={container}>
            <SectionHeader id="gallery-title" title={`${service.title} work`} measure={`${gallery.length} photos`} />
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <li key={item.id}>
                  <figure>
                    <div className="relative aspect-[3/2] overflow-hidden bg-line">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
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

      {related.length > 0 && (
        <FeaturedProjects
          projects={related}
          title={`${service.title} projects`}
          intro={`Scope, materials and details from recent ${name} jobs.`}
        />
      )}

      <QuoteForm defaultService={service.id} title={`Get a free ${name} quote`} />
    </div>
  );
}
