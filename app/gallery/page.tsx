import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Gallery } from "@/components/sections/Gallery";
import { Cta } from "@/components/sections/Cta";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.galleryBreadcrumb?.seo };

export default function GalleryPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.galleryBreadcrumb} globalUI={commonData.globalUI} />
      <Gallery data={sectionData.Gallery?.variants?.SolarGallery1} />
      <Cta data={sectionData.Cta?.variants?.SolarCta3} />
    </main>
  );
}
