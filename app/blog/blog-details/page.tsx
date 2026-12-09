import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { BlogsSection } from "@/components/sections/BlogsSection";

const templateData: SolvexaTemplateData = rawData;

// One common detail page for every post: all blog links point here.
export const metadata: Metadata = { ...templateData.common.breadcrumbs["blog-details"]?.seo };

export default function BlogDetailsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs["blog-details"]} globalUI={commonData.globalUI} />
      <BlogDetail data={sectionData.BlogDetail?.variants?.SolarBlogDetail1} />
      <BlogsSection data={sectionData.Blogs?.variants?.SolarBlogs2} tone="tint" />
    </main>
  );
}
