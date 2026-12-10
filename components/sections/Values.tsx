import type { ValuesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ValuesData;
};

/**
 * Mission, vision and values on the cool tint band. The heading centred, then three tall white cards side by side from
 * 1024px up. Each card: an icon in a blue circle, the title and the text, and
 * a blue line along its foot that grows across the card on hover while the card turns navy.
 * Tablets: the cards in one column, each laid out in a row (icon left, words right). Phones: one column.
 */
export const Values = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-10 grid gap-5 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.8rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 120}
              className="group relative overflow-hidden rounded-sm bg-[var(--color-bg-card)] p-6 transition-colors duration-500 hover:bg-[var(--color-ink)] sm:flex sm:gap-6 sm:p-8 lg:block lg:p-[3.2rem]"
            >
              <span className="relative grid size-14 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                <Icon name={item.icon} className="size-7 lg:size-[3.4rem]" />
              </span>
              <div className="relative mt-5 min-w-0 sm:mt-0 sm:pr-14 lg:mt-[4rem] lg:pr-0">
                <h3 className="font-display text-[1.3rem] font-semibold text-[var(--color-ink)] transition-colors duration-500 group-hover:text-[var(--color-chalk)] lg:text-[1.9rem]">{item.title}</h3>
                <p className="mt-2 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] transition-colors duration-500 group-hover:text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:text-[1.3rem] lg:leading-[2.2rem]">
                  {item.text}
                </p>
              </div>
              <span aria-hidden="true" className="absolute bottom-0 left-0 h-1 w-12 bg-[var(--color-brand)] transition-[width] duration-500 group-hover:w-full lg:h-[0.4rem] lg:w-[8rem]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
