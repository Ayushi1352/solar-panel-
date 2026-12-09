import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { CleaningMethods } from "@/components/sections/CleaningMethods";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { RelatedServices } from "@/components/sections/RelatedServices";

const templateData: SolvexaTemplateData = rawData;
/** The service whose details the page shows (its key in templates.json → ServiceDetails, and its card's id) */
const SERVICE = "solar-panel-cleaning";

// One common detail page for every service: all service links point here.
export const metadata: Metadata = { ...templateData.common.breadcrumbs["service-details"]?.seo };

export default function ServiceDetailsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  const details = sectionData.ServiceDetails?.variants?.SolarServiceDetails1;
  const service = details?.items[SERVICE];
  const services = sectionData.Services?.variants?.SolarServices1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["service-details"]} globalUI={commonData.globalUI} />
      <ServiceOverview data={service?.overview} service={services?.find((item) => item.id === SERVICE)} />
      <CleaningMethods data={sectionData.CleaningMethods?.variants?.SolarCleaningMethods1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter2} />
      <RelatedServices heading={details?.related} ids={service?.relatedIds} services={services} detailsText={details?.detailsText ?? ""} />
    </main>
  );
}
