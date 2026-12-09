import Link from "next/link";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { ServicesFilter } from "@/components/sections/ServicesFilter";

/** The colour of each service icon, in turn, like a set of coloured line icons */
const iconColours = ["text-[var(--color-icon-1)]", "text-[var(--color-icon-2)]", "text-[var(--color-icon-3)]", "text-[var(--color-icon-4)]"];

/** how many services the home page shows (the services page shows them all) */
const HOME_COUNT = 8;

/**
 * The services on the light grey band. The heading centred, then the first eight services in a grid of cells split by thin lines
 * (four in a row from 1024px up, two on tablets, one on phones): a large coloured line icon, the title, two lines of text
 * and a small "Read more" link, all centred. On hover a white cell turns pale blue and a blue bar grows along its top.
 * The outlined "All services" button closes the section.
 * The services page passes filters: pills over a grid of photo cards (see ServicesFilter and ServiceCard).
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        {data.filters ? (
          <ServicesFilter items={data.items} filters={data.filters} filterLabel={data.filterLabel ?? data.label} detailsText={data.detailsText} pagination={data.pagination} />
        ) : (
          <>
            <ul className="mt-8 grid grid-cols-1 border-l border-t border-[var(--color-border)] sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-4">
              {data.items.slice(0, HOME_COUNT).map((item, index) => (
                <li key={item.id} data-reveal className="min-w-0 border-b border-r border-[var(--color-border)] bg-[var(--color-bg-card)]">
                  <Link
                    href={item.url}
                    className="group relative flex h-full flex-col items-center px-3 py-6 text-center transition-colors duration-300 hover:bg-[var(--color-brand-soft)] sm:px-5 sm:py-8 lg:px-[2.8rem] lg:py-[4rem]"
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--color-brand)] transition-transform duration-300 group-hover:scale-x-100" />
                    <Icon name={item.icon} className={`size-10 lg:size-[5.2rem] ${iconColours[index % iconColours.length]}`} />
                    <span className="mt-4 font-display text-[0.98rem] font-semibold leading-snug text-[var(--color-ink)] lg:mt-[2rem] lg:text-[1.5rem]">{item.title}</span>
                    <span className="mt-2 line-clamp-2 font-sans text-[0.82rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.12rem] lg:leading-[1.8rem]">{item.text}</span>
                    <span className="mt-auto pt-4 font-sans text-[0.82rem] font-medium text-[var(--color-brand)] lg:pt-[1.8rem] lg:text-[1.1rem]">
                      {data.detailsText} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            {data.buttonText && data.buttonUrl && (
              <div data-reveal className="mt-8 flex justify-center lg:mt-[3.2rem]">
                <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize}`}>
                  {data.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
