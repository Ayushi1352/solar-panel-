import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Sitemap } from "@/components/sections/Sitemap";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.sitemapBreadcrumb?.seo };

export default function SitemapPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.sitemapBreadcrumb} globalUI={commonData.globalUI} />
      <Sitemap data={sectionData.Sitemap?.variants?.SolarSitemap1} />
    </main>
  );
}
