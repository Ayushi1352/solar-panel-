import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
};

/**
 * Our journey, on navy. The heading on the left; the milestones as a timeline that zig-zags along a blue line down the
 * middle from 1024px up: the year in large blue figures on one side of the line, the title and the text in a card on
 * the other, swapping sides every row, a blue dot with a navy ring on the line at each row.
 * Phones and tablets: the line runs down the left, every milestone to the right of it.
 */
export const Timeline = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <ol className="relative mt-10 lg:mt-[4rem]">
          {data.items.map((item, index) => {
            const flip = index % 2 === 1;
            return (
              <li key={item.id} data-reveal className="relative grid gap-2 pb-10 pl-10 last:pb-0 lg:grid-cols-2 lg:gap-[6rem] lg:pb-[4rem] lg:pl-0">
                {/* the line and the dot */}
                <span aria-hidden="true" className="absolute bottom-0 left-[0.6rem] top-0 w-[2px] bg-[var(--color-ink-line)] lg:left-1/2 lg:w-[0.2rem] lg:-translate-x-1/2" />
                <span aria-hidden="true" className="absolute left-0 top-1 size-[1.4rem] rounded-full border-4 border-[var(--color-ink)] bg-[var(--color-brand)] lg:left-1/2 lg:top-[1rem] lg:size-[2.4rem] lg:-translate-x-1/2 lg:border-[0.5rem]" />
                <p className={`font-display text-[2rem] font-bold leading-none tracking-[-0.03em] text-[var(--color-brand)] lg:text-[3.6rem] ${flip ? "lg:order-2" : "lg:text-right"}`}>{item.year}</p>
                <div className={`rounded-sm border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 lg:border-[0.0625rem] lg:p-[3.2rem] ${flip ? "lg:order-1 lg:text-right" : ""}`}>
                  <h3 className="font-display text-[1.15rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{item.title}</h3>
                  <p className="mt-2 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
