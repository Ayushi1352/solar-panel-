import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Projects } from "@/components/sections/Projects";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.projectsBreadcrumb?.seo };

export default function ProjectsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.projectsBreadcrumb} globalUI={commonData.globalUI} />
      <Projects data={sectionData.Projects?.variants?.SolarProjects2} />
      <Cta data={sectionData.Cta?.variants?.SolarCta2} tone="tint" />
    </main>
  );
}
