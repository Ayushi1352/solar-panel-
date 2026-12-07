import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BookingForm } from "@/components/sections/BookingForm";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["book-inspection"]?.seo };

export default function BookInspectionPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["book-inspection"]} globalUI={commonData.globalUI} />
      <BookingForm data={sectionData.Booking?.variants?.SolarBooking1} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.SolarTestimonials1} tone="tint" />
    </main>
  );
}
