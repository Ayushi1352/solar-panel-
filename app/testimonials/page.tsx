import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { VideoSection } from "@/components/sections/VideoSection";
import { CtaSection } from "@/components/sections/CtaSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.testimonials?.seo };

export default function TestimonialsPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.testimonials} globalUI={commonData.globalUI} />
      <ReviewsSection data={sectionData.Reviews?.variants?.SolarReviews1} />
      <VideoSection data={sectionData.Video?.variants?.SolarVideo1} />
      <CtaSection data={sectionData.Cta?.variants?.SolarCta1} />
    </main>
  );
}
