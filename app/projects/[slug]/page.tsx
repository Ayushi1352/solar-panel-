import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ProjectDetail } from "@/components/sections/ProjectDetail";
import { Projects } from "@/components/sections/Projects";

// One common detail page for every project: every card links to /projects/project-details, the only slug.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.projectDetailBreadcrumb?.seo };

/** The slugs of the project cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as SolvexaTemplateData).categories.SolarMaintenance.sections.Projects?.variants?.SolarProjects2?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ProjectDetailsPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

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
