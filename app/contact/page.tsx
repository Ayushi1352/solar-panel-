import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";

const templateData: SolvexaTemplateData = rawData;

export const metadata: Metadata = { ...templateData.common.breadcrumbs.contact?.seo };

export default function ContactPage() {
  const sectionData = templateData.categories.SolarMaintenance?.sections;
  const commonData = templateData.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.breadcrumbs.contact} globalUI={commonData.globalUI} />
      <ContactSection data={sectionData.Contact?.variants?.SolarContact1} form={sectionData.EnquiryForm?.variants?.SolarEnquiryForm1} company={commonData.company} />
      <FaqSection data={sectionData.Faq?.variants?.SolarFaq1} tone="tint" />
    </main>
  );
}
