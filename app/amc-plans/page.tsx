import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PlansSection } from "@/components/sections/PlansSection";
import { PlanComparison } from "@/components/sections/PlanComparison";
import { VisitCalendar } from "@/components/sections/VisitCalendar";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["amc-plans"]?.seo };

export default function AmcPlansPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["amc-plans"]} globalUI={commonData.globalUI} />
      <PlansSection data={sectionData.Plans?.variants?.SolarPlans1} />
      <PlanComparison data={sectionData.PlanComparison?.variants?.SolarPlanComparison1} />
      <VisitCalendar data={sectionData.VisitCalendar?.variants?.SolarVisitCalendar1} />
      <FaqSection data={sectionData.ServiceDetails?.variants?.SolarServiceDetails1?.items["preventive-maintenance"]?.faq} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta3} tone="white" />
    </main>
  );
}
