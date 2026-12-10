import type { RelatedServicesData, ServiceItem } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: RelatedServicesData;
  services?: ServiceItem[];
};

/**
 * "Related services" on the cool tint band: the heading centred and the three related services as cards (see
 * ServiceCard), three in a row from 1024px up, two on tablets, one on phones.
 */
export const RelatedServices = ({ data, services }: Props) => {
  if (!data || !services) return null;
  const related = data.serviceIds.map((id) => services.find((service) => service.id === id));

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {related.map((item, order) =>
            item ? (
              <li key={item.id} data-reveal data-reveal-delay={order * 100} className={`min-w-0 ${order === 2 ? "sm:max-lg:hidden" : ""}`}>
                <ServiceCard item={item} detailsText={data.detailsText} />
              </li>
            ) : null,
          )}
        </ul>
      </div>
    </section>
  );
};
