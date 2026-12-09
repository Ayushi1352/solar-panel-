import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.galleryBreadcrumb?.seo };

export default function GalleryPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.galleryBreadcrumb} globalUI={commonData.globalUI} />
      <Gallery data={sectionData.Gallery?.variants?.SolarGallery1} />
      <Cta data={sectionData.Cta?.variants?.SolarCta2} />
    </main>
  );
}
