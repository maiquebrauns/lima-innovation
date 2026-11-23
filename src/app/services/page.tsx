import React from "react";
import type { Metadata } from "next";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Exterior services | Lima Innovations",
  description:
    "Window, door, siding and deck installation across Loveland and Northern Colorado. Free on-site estimates.",
};

export default function ServicesIndexPage() {
  return (
    <div className="pt-[72px]">
      <ServicesSection as="h1" title="Exterior services" />
      <ProcessSection />
      <QuoteForm />
    </div>
  );
}
