import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";

export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.contactBreadcrumb?.seo };

export default function ContactUsPage() {
  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.contactBreadcrumb} globalUI={commonData.globalUI} />
      <Contact data={sectionData.Contact?.variants?.SolarContact1} form={sectionData.EnquiryForm?.variants?.SolarEnquiryForm1} company={commonData.company} />
      <Faq data={sectionData.Faq?.variants?.SolarFaq1} tone="tint" />
    </main>
  );
}
