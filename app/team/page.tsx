import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Team } from "@/components/sections/Team";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.teamBreadcrumb?.seo };

export default function TeamPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;
  const team = sectionData.Team?.variants?.SolarTeam1;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.teamBreadcrumb} globalUI={commonData.globalUI} />
      {/* the whole team, so the "Meet the whole team" button (which links here) is left out */}
      <Team data={team && { ...team, buttonText: undefined, buttonUrl: undefined }} />
    </main>
  );
}
