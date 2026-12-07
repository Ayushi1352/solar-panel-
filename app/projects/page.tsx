import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.projects?.seo };

export default function ProjectsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.projects} globalUI={commonData.globalUI} />
      <ProjectsSection data={sectionData.Projects?.variants?.SolarProjects2} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.SolarTestimonials1} tone="tint" />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta3} />
    </main>
  );
}
