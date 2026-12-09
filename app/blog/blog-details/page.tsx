import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";

// One common detail page for every post: all blog links point here.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.blogDetailBreadcrumb?.seo };

export default function BlogDetailsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.blogDetailBreadcrumb} globalUI={commonData.globalUI} />
      <BlogDetail data={sectionData.BlogDetail?.variants?.SolarBlogDetail1} />
      <Blogs data={sectionData.Blogs?.variants?.SolarBlogs2} tone="tint" />
    </main>
  );
}
