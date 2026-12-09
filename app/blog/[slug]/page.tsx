import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { BlogDetail } from "@/components/sections/BlogDetail";
import { Blogs } from "@/components/sections/Blogs";

// One common detail page for every post: every card links to /blog/blog-details, the only slug.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.blogDetailBreadcrumb?.seo };

/** The slugs of the blog cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as SolvexaTemplateData).categories.SolarMaintenance.sections.BlogGrid?.variants?.SolarBlogGrid1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function BlogDetailsPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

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
