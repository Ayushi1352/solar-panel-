import type { InspectionIncludesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: InspectionIncludesData;
};

/**
 * What the free inspection covers, on white, under the booking form. The heading centred, then the six checks as cards,
 * three in a row from 1024px up (two on tablets, one on phones): a blue icon tile with the check's number in large faint
 * type behind it on the right, the title and a line of text. On hover a card lifts, its border turns blue and its icon
 * tile fills blue. Under them a navy strip: "Before we arrive" with its icon on the left, the checklist in two columns
 * in the middle, and the visit's key facts stacked on the right (all stacked on phones and tablets).
 */
export const InspectionIncludes = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 90}
              className="group relative min-w-0 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--color-brand)] hover:shadow-[0_1.2rem_3rem_var(--color-shadow)] lg:border-[0.0625rem] lg:p-[3.2rem]"
            >
              <span aria-hidden="true" className="absolute right-4 top-2 font-display text-[3rem] font-bold leading-none text-[var(--color-bg-tint)] transition-colors duration-300 group-hover:text-[var(--color-brand-soft)] lg:right-[2.4rem] lg:top-[1.6rem] lg:text-[6.4rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="relative grid size-12 place-items-center rounded-sm bg-[var(--color-brand-soft)] text-[var(--color-brand)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[5.6rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
              </span>
              <h3 className="relative mt-5 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:mt-[2.4rem] lg:text-[1.6rem]">{item.title}</h3>
              <p className="relative mt-2 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-8 grid gap-6 rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:mt-[3.2rem] lg:grid-cols-[22rem_1fr_24rem] lg:items-center lg:gap-[4rem] lg:p-[4rem]">
          <p className="flex items-center gap-3 font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:flex-col lg:items-start lg:gap-[1.6rem] lg:text-[2rem] lg:leading-[1.3]">
            <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.6rem]">
              <Icon name={data.prepare.icon} className="size-5 lg:size-[2.6rem]" />
            </span>
            {data.prepare.title}
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:gap-x-[3.2rem] lg:gap-y-[1.6rem] lg:border-x lg:border-[var(--color-ink-line)] lg:px-[4rem]">
            {data.prepare.items.map((entry) => (
              <li key={entry} className="flex gap-3 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-chalk-70)] lg:gap-[1.2rem] lg:text-[1.2rem] lg:leading-[1.9rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-brand-light)] lg:mt-[0.1rem] lg:size-[1.8rem]" />
                {entry}
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-[1rem]">
            {data.prepare.facts.map((fact) => (
              <li key={fact.id} className="flex items-center gap-2 rounded-sm bg-[var(--color-chalk-6)] px-3 py-2 font-sans text-[0.85rem] font-medium text-[var(--color-chalk)] lg:gap-[1rem] lg:px-[1.6rem] lg:py-[1.1rem] lg:text-[1.15rem]">
                <Icon name={fact.icon} className="size-4 shrink-0 text-[var(--color-brand-light)] lg:size-[1.7rem]" />
                {fact.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
