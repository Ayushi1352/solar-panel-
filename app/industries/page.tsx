import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Industries } from "@/components/sections/Industries";
import { Projects } from "@/components/sections/Projects";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.industriesBreadcrumb?.seo };

export default function IndustriesPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.industriesBreadcrumb} globalUI={commonData.globalUI} />
      <Industries data={sectionData.Industries?.variants?.SolarIndustries1} />
      <Projects data={sectionData.Projects?.variants?.SolarProjects1} />
      <Cta data={sectionData.Cta?.variants?.SolarCta1} tone="tint" />
    </main>
  );
}
