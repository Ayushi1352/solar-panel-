import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TeamSection } from "@/components/sections/TeamSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.team?.seo };

export default function TeamPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;
  const team = sectionData.Team?.variants?.SolarTeam1;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.team} globalUI={commonData.globalUI} />
      {/* the whole team, so the "Meet the whole team" button (which links here) is left out */}
      <TeamSection data={team && { ...team, buttonText: undefined, buttonUrl: undefined }} />
      <CertificationsSection data={sectionData.Certifications?.variants?.SolarCertifications1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta2} tone="tint" />
    </main>
  );
}
