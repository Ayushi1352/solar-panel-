import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SitemapSection } from "@/components/sections/SitemapSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.sitemap?.seo };

export default function SitemapPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.sitemap} globalUI={commonData.globalUI} />
      <SitemapSection data={sectionData.Sitemap?.variants?.SolarSitemap1} />
    </main>
  );
}
