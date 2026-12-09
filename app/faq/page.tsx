import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.faqBreadcrumb?.seo };

export default function FaqPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.faqBreadcrumb} globalUI={commonData.globalUI} />
      <Faq data={sectionData.Faq?.variants?.SolarFaq2} />
    </main>
  );
}
