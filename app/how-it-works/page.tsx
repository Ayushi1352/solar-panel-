import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { VisitSteps } from "@/components/sections/VisitSteps";
import { Promises } from "@/components/sections/Promises";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.howItWorksBreadcrumb?.seo };

export default function HowItWorksPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.howItWorksBreadcrumb} globalUI={commonData.globalUI} />
      <Process data={sectionData.Process?.variants?.SolarProcess2} tone="tint" />
      <Promises data={sectionData.Promises?.variants?.SolarPromises1} />
      <VisitSteps data={sectionData.VisitSteps?.variants?.SolarVisitSteps1} />
    </main>
  );
}
