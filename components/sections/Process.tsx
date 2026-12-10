import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ProcessData;
  tone?: "white" | "tint";
};

/**
 * The steps of a service, on white. The heading centred, then the steps in a row from 1024px up, joined by a dashed
 * blue line through their icon circles: each step has a navy icon circle with a blue ring and its number on a small
 * blue badge, the title and the text, all centred.
 * Phones and tablets: a vertical timeline, the dashed line running down the left through the circles, the words beside
 * them.
 */
export const Process = ({ data, tone = "white" }: Props) => {
  if (!data) return null;
  const count = data.steps.length;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-card)]"} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol className={`relative mt-10 lg:mt-[4rem] lg:grid lg:gap-[3.2rem] ${count === 5 ? "lg:grid-cols-5" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
          {data.steps.map((step, index) => (
            <li
              key={step.id}
              data-reveal
              data-reveal-delay={index * 120}
              className="relative flex gap-5 pb-9 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
            >
              {/* the dashed line joining this circle to the next: down the left on phones and tablets, across from 1024px up */}
              {index < count - 1 && (
                <>
                  <span aria-hidden="true" className="absolute bottom-0 left-7 top-14 border-l-2 border-dashed border-[var(--color-brand)] lg:hidden" />
                  <span aria-hidden="true" className="absolute left-1/2 top-[2.4rem] hidden w-[calc(100%+3.2rem)] border-t-[0.2rem] border-dashed border-[var(--color-brand)] lg:block" />
                </>
              )}
              <span className="relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-[var(--color-ink)] text-[var(--color-brand)] ring-4 ring-[var(--color-brand-soft)] lg:size-[4.8rem] lg:ring-[0.8rem]">
                <Icon name={step.icon} className="size-6 lg:size-[2.2rem]" />
                <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-[var(--color-brand)] font-sans text-[0.7rem] font-bold text-[var(--color-white)] lg:-right-[0.4rem] lg:-top-[0.4rem] lg:size-[3rem] lg:text-[1.1rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <div className="min-w-0 pt-1 lg:pt-0">
                <h3 className="font-display text-[1.15rem] font-semibold text-[var(--color-ink)] lg:mt-[3rem] lg:text-[1.7rem]">{step.title}</h3>
                <p className="mt-1.5 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-text-soft)] lg:mx-auto lg:mt-[1.2rem] lg:max-w-[32rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
