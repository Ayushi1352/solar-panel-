import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BookingForm } from "@/components/sections/BookingForm";
import { InspectionIncludes } from "@/components/sections/InspectionIncludes";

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
      <InspectionIncludes data={sectionData.InspectionIncludes?.variants?.SolarInspectionIncludes1} />
    </main>
  );
}
