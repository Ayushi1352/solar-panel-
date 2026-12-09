import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { VisitSteps } from "@/components/sections/VisitSteps";
import { PromisesSection } from "@/components/sections/PromisesSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["how-it-works"]?.seo };

export default function HowItWorksPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["how-it-works"]} globalUI={commonData.globalUI} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess2} tone="tint" />
      <PromisesSection data={sectionData.Promises?.variants?.SolarPromises1} />
      <VisitSteps data={sectionData.VisitSteps?.variants?.SolarVisitSteps1} />
    </main>
  );
}
