import React from "react";
import { BEFORE_AFTER, LIMA_CONFIG } from "@/data/content";
import { HeroSection } from "@/components/HeroSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { RecentJobs } from "@/components/home/RecentJobs";
import { ServiceAreaMap } from "@/components/ServiceAreaMap";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { CtaBand } from "@/components/CtaBand";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { JobStory } from "@/components/JobStory";
import { container } from "@/lib/ui";

export default function HomePage() {
  const { phone, phoneHref } = LIMA_CONFIG.company;

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <RecentJobs />
      <BeforeAfterSection items={BEFORE_AFTER.filter((b) => b.featured)} className="bg-snow" />
      <JobStory />
      <CtaBand />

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
          <div data-reveal="zoom" data-lenis-prevent>
            <ServiceAreaMap />
          </div>
        </div>
      </section>

      <QuoteForm />
    </>
  );
}
