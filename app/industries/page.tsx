import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.industries?.seo };

export default function IndustriesPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.industries} globalUI={commonData.globalUI} />
      <IndustriesSection data={sectionData.Industries?.variants?.SolarIndustries1} />
      <ProjectsSection data={sectionData.Projects?.variants?.SolarProjects1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} tone="tint" />
    </main>
  );
}
