import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { VisitSteps } from "@/components/sections/VisitSteps";
import { ReportPreview } from "@/components/sections/ReportPreview";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["how-it-works"]?.seo };

export default function HowItWorksPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["how-it-works"]} globalUI={commonData.globalUI} />
      <ProcessSection data={sectionData.Process?.variants?.SolarProcess2} />
      <VisitSteps data={sectionData.VisitSteps?.variants?.SolarVisitSteps1} />
      <ReportPreview data={sectionData.ReportPreview?.variants?.SolarReportPreview1} />
      <FaqSection data={sectionData.Faq?.variants?.SolarFaq1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} tone="white" />
    </main>
  );
}
