import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

const templateData: SolvexaTemplateData = rawData;

// One common detail page for every project: all project links point here.
export const metadata: Metadata = { ...templateData.common.breadcrumbs["project-details"]?.seo };

export default function ProjectDetailsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  const related = sectionData.Projects?.variants?.SolarProjects3;
  // the more projects under the case study: four cards in a row, the same size as on the projects page
  const others = sectionData.Projects?.variants?.SolarProjects2?.items.slice(1, 5);

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["project-details"]} globalUI={commonData.globalUI} />
      <ProjectDetail data={sectionData.ProjectDetail?.variants?.SolarProjectDetail1} />
      <ProjectsSection data={related && others && { ...related, items: others }} tone="tint" />
    </main>
  );
}
