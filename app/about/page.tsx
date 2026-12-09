import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutSection } from "@/components/sections/AboutSection";
import { ValuesSection } from "@/components/sections/ValuesSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { TeamSection } from "@/components/sections/TeamSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.about?.seo };

export default function AboutPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.about} globalUI={commonData.globalUI} />
      <AboutSection data={sectionData.About?.variants?.SolarAbout1} showButton={false} />
      <ValuesSection data={sectionData.Values?.variants?.SolarValues1} />
      <TimelineSection data={sectionData.Timeline?.variants?.SolarTimeline1} />
      <CertificationsSection data={sectionData.Certifications?.variants?.SolarCertifications1} />
      <TeamSection data={sectionData.Team?.variants?.SolarTeam1} limit={4} tone="tint" />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
