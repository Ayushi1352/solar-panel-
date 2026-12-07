import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs["project-details"]?.seo };

export default function ProjectDetailsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["project-details"]} globalUI={commonData.globalUI} />
      <ProjectDetail data={sectionData.ProjectDetail?.variants?.SolarProjectDetail1} />
      <ProjectsSection data={sectionData.Projects?.variants?.SolarProjects3} tone="tint" layout="grid" />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta3} />
    </main>
  );
}
