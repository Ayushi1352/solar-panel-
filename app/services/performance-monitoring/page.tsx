import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { DashboardSection } from "@/components/sections/DashboardSection";
import { ServiceIncluded } from "@/components/sections/ServiceIncluded";
import { ServiceSigns } from "@/components/sections/ServiceSigns";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { RelatedServices } from "@/components/sections/RelatedServices";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;
/** This service's key in templates.json (its breadcrumb, its details and its card in the services list) */
const SERVICE = "performance-monitoring";

export const metadata: Metadata = { ...templateData.common.breadcrumbs[SERVICE]?.seo };

export default function PerformanceMonitoringPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  const details = sectionData.ServiceDetails?.variants?.SolarServiceDetails1;
  const service = details?.items[SERVICE];
  const services = sectionData.Services?.variants?.SolarServices1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs[SERVICE]} globalUI={commonData.globalUI} />
      <ServiceOverview data={service?.overview} service={services?.find((item) => item.id === SERVICE)} />
      <DashboardSection data={sectionData.Dashboard?.variants?.SolarDashboard1} />
      <ServiceIncluded heading={service?.included} items={service?.includedItems} includedLabel={details?.included.label ?? ""} />
      <ServiceSigns data={service?.signs} tag={details?.signsTag ?? ""} />
      <ProcessSection data={service?.process} />
      <FaqSection data={service?.faq} />
      <RelatedServices heading={details?.related} ids={service?.relatedIds} services={services} detailsText={details?.detailsText ?? ""} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta3} />
    </main>
  );
}
