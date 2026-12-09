import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { Newsletter } from "@/components/sections/Newsletter";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.blogBreadcrumb?.seo };

export default function BlogPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogBreadcrumb} globalUI={commonData.globalUI} />
      <BlogGrid data={sectionData.BlogGrid?.variants?.SolarBlogGrid1} />
      <Newsletter data={sectionData.Newsletter?.variants?.SolarNewsletter1} />
    </main>
  );
}
