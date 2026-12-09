import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { CleaningMethods } from "@/components/sections/CleaningMethods";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { RelatedServices } from "@/components/sections/RelatedServices";

// One common detail page for every service: every card links to /services/service-details, the only slug.
export const metadata: Metadata = { ...(rawData as SolvexaTemplateData).common.serviceDetailBreadcrumb?.seo };

/** The slugs of the service cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as SolvexaTemplateData).categories.SolarMaintenance.sections.Services?.variants?.SolarServices1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: SolvexaTemplateData = rawData;
  const sectionData = templateData?.categories?.SolarMaintenance?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  const details = sectionData.ServiceDetails?.variants?.SolarServiceDetails1;
  const services = sectionData.Services?.variants?.SolarServices1?.items;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={details?.overview} service={services?.[0]} />
      <CleaningMethods data={sectionData.CleaningMethods?.variants?.SolarCleaningMethods1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.SolarBeforeAfter2} />
      <RelatedServices heading={details?.related} ids={details?.relatedIds} services={services} detailsText={details?.detailsText ?? ""} />
    </main>
  );
}
