import type { HeadingData, ServiceItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * "Related services" on the cool tint band: the heading centred and the three related services as cards (see
 * ServiceCard), three in a row from 1024px up, two on tablets, one on phones. Each card keeps its number from the
 * full list of services.
 */
export const RelatedServices = ({ heading, ids, services, detailsText }: { heading?: HeadingData; ids?: string[]; services?: ServiceItem[]; detailsText: string }) => {
  if (!heading || !ids || !services) return null;
  const related = ids.map((id) => ({ item: services.find((service) => service.id === id), index: services.findIndex((service) => service.id === id) })).filter((entry) => entry.item);

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={heading.label} title={heading.title} titleHighlight={heading.titleHighlight} text={heading.text} align="center" />
        <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-x-[3.2rem]">
          {related.map(({ item, index }, order) =>
            item ? (
              <li key={item.id} data-reveal data-reveal-delay={order * 100} className={`min-w-0 ${order === 2 ? "sm:max-lg:hidden" : ""}`}>
                <ServiceCard item={item} index={index} detailsText={detailsText} />
              </li>
            ) : null,
          )}
        </ul>
      </div>
    </section>
  );
};
