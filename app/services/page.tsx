import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.services?.seo };

export default function ServicesPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.services} globalUI={commonData.globalUI} />
      <ServicesSection data={sectionData.Services?.variants?.SolarServices2} />
      <ComparisonSection data={sectionData.Comparison?.variants?.SolarComparison1} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess2} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
