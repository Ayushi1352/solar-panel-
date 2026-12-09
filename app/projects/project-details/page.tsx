import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { Projects } from "@/components/sections/Projects";

// One common detail page for every project: all project links point here.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.projectDetailBreadcrumb?.seo };

export default function ProjectDetailsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const related = sectionData.Projects?.variants?.SolarProjects3;
  // the more projects under the case study: four cards in a row, the same size as on the projects page
  const others = sectionData.Projects?.variants?.SolarProjects2?.items.slice(1, 5);

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.projectDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ProjectDetail data={sectionData.ProjectDetail?.variants?.SolarProjectDetail1} />
      <Projects data={related && others && { ...related, items: others }} tone="tint" />
    </main>
  );
}
