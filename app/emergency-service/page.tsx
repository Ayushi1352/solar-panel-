import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { EmergencyCall } from "@/components/sections/EmergencyCall";
import { EmergencyIssues } from "@/components/sections/EmergencyIssues";
import { SafetyTips } from "@/components/sections/SafetyTips";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["emergency-service"]?.seo };

export default function EmergencyServicePage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["emergency-service"]} globalUI={commonData.globalUI} />
      <EmergencyCall data={sectionData.EmergencyCall?.variants?.SolarEmergencyCall1} />
      <EmergencyIssues data={sectionData.EmergencyIssues?.variants?.SolarEmergencyIssues1} />
      <SafetyTips data={sectionData.SafetyTips?.variants?.SolarSafetyTips1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta3} />
    </main>
  );
}
