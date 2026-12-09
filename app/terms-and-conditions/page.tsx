import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.termsAndConditionsBreadcrumb?.seo };

export default function TermsAndConditionsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.termsAndConditionsBreadcrumb} globalUI={commonData.globalUI} />
      <LegalContent data={sectionData.Legal?.variants?.SolarLegal2} />
    </main>
  );
}
