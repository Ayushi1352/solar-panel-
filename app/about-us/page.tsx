import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Values } from "@/components/sections/Values";
import { Timeline } from "@/components/sections/Timeline";
import { Certifications } from "@/components/sections/Certifications";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.aboutBreadcrumb?.seo };

export default function AboutUsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.aboutBreadcrumb} globalUI={commonData.globalUI} />
      <AboutUs data={sectionData.AboutUs?.variants?.SolarAboutUs1} showButton={false} />
      <Values data={sectionData.Values?.variants?.SolarValues1} />
      <Timeline data={sectionData.Timeline?.variants?.SolarTimeline1} />
      <Certifications data={sectionData.Certifications?.variants?.SolarCertifications1} />
      <Team data={sectionData.Team?.variants?.SolarTeam1} limit={4} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
