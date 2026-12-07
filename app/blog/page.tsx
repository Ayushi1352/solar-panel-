import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { NewsletterSection } from "@/components/sections/NewsletterSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.blog?.seo };

export default function BlogPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.blog} globalUI={commonData.globalUI} />
      <BlogGrid data={sectionData.BlogGrid?.variants?.SolarBlogGrid1} />
      <NewsletterSection data={sectionData.Newsletter?.variants?.SolarNewsletter1} />
    </main>
  );
}
