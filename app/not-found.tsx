import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).categories.SolarMaintenance.sections.NotFound?.variants?.SolarNotFound1?.seo };

export default function NotFoundPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  if (!sectionData) return null;

  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden bg-[var(--color-ink)]">
      <NotFound data={sectionData.NotFound?.variants?.SolarNotFound1} />
    </main>
  );
}
