import React from "react";
import { LIMA_CONFIG } from "@/data/content";
import { HeroSection } from "@/components/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { RecentJobs } from "@/components/home/RecentJobs";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { QuoteSection } from "@/components/QuoteSection";
import { container } from "@/lib/ui";

export default function HomePage() {
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <RecentJobs />
      <FeaturedProjects />
      <ProcessSection />

      <section id="service-area" aria-labelledby="service-area-title" className="bg-snow py-20 sm:py-28">
        <div className={container}>
          <SectionHeader
            id="service-area-title"
            title="Proudly serving Northern Colorado"
            intro={
              <>
                Based in Loveland and working across the northern Front Range. Not sure we cover your street?{" "}
                <a href={phoneHref} className="font-semibold text-forest underline decoration-cedar underline-offset-4">
                  Call {phone}
                </a>
                .
              </>
            }
            measure={`${LIMA_CONFIG.serviceAreas.length} towns`}
          />
          <ServiceAreaMap />
        </div>
      </section>

      <QuoteSection />
    </>
  );
}
