import type { HeadingData, IconCardItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * "What's included" on white: the heading centred, then the tasks as a grid of cards (three in a row from 1024px up,
 * two on tablets, one on phones). Each card: a light tint tile with a navy icon, a small amber "Included" check chip,
 * the title and the text; on hover the tile turns amber and the card lifts with a soft shadow.
 */
export const ServiceIncluded = ({ heading, items, includedLabel }: { heading?: HeadingData; items?: IconCardItem[]; includedLabel: string }) => {
  if (!heading || !items) return null;

  return (
    <section className={`bg-[var(--color-bg-card)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={heading.label} title={heading.title} titleHighlight={heading.titleHighlight} text={heading.text} align="center" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 100}
              className="group min-w-0 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-main)] p-5 transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:bg-[var(--color-bg-card)] sm:p-6 lg:border-[0.0625rem] lg:p-[3.2rem]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid size-12 place-items-center rounded-sm bg-[var(--color-bg-tint)] text-[var(--color-ink)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] lg:size-[4.8rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
                </span>
                <span className="flex items-center gap-1 rounded-sm bg-[var(--color-leaf-soft)] px-2.5 py-1 font-sans text-[0.7rem] font-semibold text-[var(--color-leaf)] lg:gap-[0.4rem] lg:px-[1rem] lg:py-[0.4rem] lg:text-[1rem]">
                  <Icon name="PiCheckBold" className="size-3 lg:size-[1rem]" />
                  {includedLabel}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:mt-[2.4rem] lg:text-[1.75rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.22rem] lg:leading-[2.05rem]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
