import type { VisitCalendarData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/** The colour of each kind of visit, in the order of the legend */
const visitColours = ["bg-[var(--color-brand)] text-[var(--color-white)]", "bg-[var(--color-sky)] text-[var(--color-white)]", "bg-[var(--color-leaf)] text-[var(--color-white)]"];

/**
 * A year of AMC care as a wall calendar, on the cool tint band. The heading on the left and the legend (the kinds of
 * visit, each with its colour) on the right of it. Then twelve month tiles: six in a row from 1024px up, four on
 * tablets, two on phones. A month with a visit is navy with its visit on a coloured chip and the tasks under it; a month
 * without one is white with a dotted border and its remote checks in grey.
 */
export const VisitCalendar = ({ data }: { data?: VisitCalendarData }) => {
  if (!data) return null;
  const colourOf = (visit: string) => visitColours[Math.max(0, data.legend.findIndex((item) => item.id === visit))];
  const labelOf = (visit: string) => data.legend.find((item) => item.id === visit)?.label ?? visit;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0 lg:max-w-[86rem]" />
          <ul data-reveal className="flex flex-wrap gap-x-5 gap-y-2 lg:shrink-0 lg:flex-col lg:gap-[1.2rem]">
            {data.legend.map((item, index) => (
              <li key={item.id} className="flex items-center gap-2 font-sans text-[0.88rem] font-medium text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.2rem]">
                <span className={`size-3 rounded-full lg:size-[1.2rem] ${visitColours[index]}`} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
        <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:mt-[4rem] lg:grid-cols-6 lg:gap-[1.6rem]">
          {data.months.map((month, index) => (
            <li
              key={month.id}
              data-reveal
              data-reveal-delay={(index % 6) * 70}
              className={`flex min-w-0 flex-col rounded-sm p-4 lg:min-h-[24rem] lg:p-[2.2rem] ${
                month.visit ? "bg-[var(--color-ink)] text-[var(--color-chalk)]" : "border-2 border-dashed border-[var(--color-border-strong)] bg-[var(--color-bg-card)] lg:border-[0.15rem]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`font-display text-[1.15rem] font-bold lg:text-[1.7rem] ${month.visit ? "" : "text-[var(--color-ink)]"}`}>{month.label}</span>
                <Icon name={month.visit ? "PiCalendarCheck" : "PiCalendarBlank"} className={`size-5 lg:size-[2rem] ${month.visit ? "text-[var(--color-brand)]" : "text-[var(--color-text-muted)]"}`} />
              </div>
              {month.visit && (
                <span className={`mt-3 w-fit rounded-sm px-2.5 py-0.5 font-sans text-[0.7rem] font-bold lg:mt-[1.4rem] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1rem] ${colourOf(month.visit)}`}>{labelOf(month.visit)}</span>
              )}
              <ul className="mt-3 space-y-1.5 lg:mt-[1.4rem] lg:space-y-[0.7rem]">
                {month.tasks.map((task) => (
                  <li key={task} className={`flex gap-1.5 font-sans text-[0.78rem] leading-snug lg:gap-[0.6rem] lg:text-[1.08rem] ${month.visit ? "text-[var(--color-chalk-70)]" : "text-[var(--color-text-muted)]"}`}>
                    <span aria-hidden="true" className={`mt-[0.45em] size-1 shrink-0 rounded-full lg:size-[0.45rem] ${month.visit ? "bg-[var(--color-brand)]" : "bg-[var(--color-border-strong)]"}`} />
                    {task}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
