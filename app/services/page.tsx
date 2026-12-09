import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Services } from "@/components/sections/Services";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.servicesBreadcrumb?.seo };

export default function ServicesPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.servicesBreadcrumb} globalUI={commonData.globalUI} />
      <Services data={sectionData.Services?.variants?.SolarServices2} />
      <Cta data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
