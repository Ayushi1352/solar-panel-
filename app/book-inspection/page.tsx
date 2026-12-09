import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BookingForm } from "@/components/sections/BookingForm";
import { InspectionIncludes } from "@/components/sections/InspectionIncludes";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.bookInspectionBreadcrumb?.seo };

export default function BookInspectionPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.bookInspectionBreadcrumb} globalUI={commonData.globalUI} />
      <BookingForm data={sectionData.Booking?.variants?.SolarBooking1} />
      <InspectionIncludes data={sectionData.InspectionIncludes?.variants?.SolarInspectionIncludes1} />
    </main>
  );
}
