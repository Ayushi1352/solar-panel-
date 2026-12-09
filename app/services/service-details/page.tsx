import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { CleaningMethods } from "@/components/sections/CleaningMethods";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { RelatedServices } from "@/components/sections/RelatedServices";

// One common detail page for every service: all service links point here and it shows the first service.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.serviceDetailBreadcrumb?.seo };

export default function ServiceDetailsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const details = sectionData.ServiceDetails?.variants?.SolarServiceDetails1;
  const services = sectionData.Services?.variants?.SolarServices1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={details?.overview} service={services?.[0]} />
      <CleaningMethods data={sectionData.CleaningMethods?.variants?.SolarCleaningMethods1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter2} />
      <RelatedServices heading={details?.related} ids={details?.relatedIds} services={services} detailsText={details?.detailsText ?? ""} />
    </main>
  );
}
