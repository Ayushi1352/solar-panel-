import type { EmergencyIssuesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { levelStyles } from "@/components/ui/levels";

/**
 * The emergencies we handle, on navy. The heading on the left and the urgency legend (coloured dots) on the right of it.
 * Then the issues as cards, three in a row from 1024px up (two on tablets, one on phones): a coloured line down the
 * left edge by urgency, the icon in a tinted circle, the urgency chip, the title and the text.
 */
export const EmergencyIssues = ({ data }: { data?: EmergencyIssuesData }) => {
  if (!data) return null;
  const labelOf = (level: string) => data.levels.find((item) => item.id === level)?.label ?? level;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0 lg:max-w-[90rem]" />
          <ul data-reveal className="flex flex-wrap gap-x-5 gap-y-2 lg:shrink-0 lg:gap-[2.4rem]">
            {data.levels.map((level) => (
              <li key={level.id} className="flex items-center gap-2 font-sans text-[0.85rem] font-medium text-[var(--color-chalk-70)] lg:gap-[0.8rem] lg:text-[1.2rem]">
                <span className={`size-2.5 rounded-full lg:size-[1rem] ${levelStyles(level.id).dot}`} />
                {level.label}
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => {
            const colour = levelStyles(item.level);
            return (
              <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 100} className="relative min-w-0 overflow-hidden rounded-sm bg-[var(--color-ink-card)] p-5 pl-6 sm:p-6 sm:pl-7 lg:p-[3.2rem] lg:pl-[3.8rem]">
                <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 lg:w-[0.5rem] ${colour.dot}`} />
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-sm bg-[var(--color-chalk-6)] text-[var(--color-brand)] lg:size-[4.8rem]">
                    <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
                  </span>
                  <span className={`rounded-sm px-2.5 py-1 font-sans text-[0.72rem] font-bold lg:px-[1rem] lg:py-[0.4rem] lg:text-[1rem] ${colour.chip}`}>{labelOf(item.level)}</span>
                </div>
                <h3 className="mt-4 font-display text-[1.1rem] font-semibold text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.8rem]">{item.title}</h3>
                <p className="mt-2 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.22rem] lg:leading-[2.05rem]">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
