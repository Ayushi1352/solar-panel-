import type { RustStagesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/** The colour of each stage, from early (green) to severe (red) */
const stageColours = ["bg-[var(--color-leaf)]", "bg-[var(--color-brand)]", "bg-[var(--color-alert)]"];

/**
 * The stages of corrosion on a mounting structure, on the cool tint band. The heading on the left; under it the stages as
 * three cards in a row from 1024px up, joined by arrows: each card has a severity bar along its top (filled to the
 * stage's level and coloured green, amber or red), the stage on a chip, the title, the text and, in a light box at its
 * foot, what we do about it. Phones and tablets: the cards one under the other, the arrows pointing down.
 */
export const RustStages = ({ data }: { data?: RustStagesData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <ol className="mt-10 grid gap-3 lg:mt-[4rem] lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch lg:gap-[1.6rem]">
          {data.items.map((item, index) => (
            <li key={item.id} className="contents">
              {index > 0 && (
                <span aria-hidden="true" className="grid place-items-center text-[var(--color-border-strong)]">
                  <Icon name="PiArrowRightBold" className="size-6 rotate-90 lg:size-[2.8rem] lg:rotate-0" />
                </span>
              )}
              <div data-reveal data-reveal-delay={index * 120} className="flex min-w-0 flex-col overflow-hidden rounded-sm bg-[var(--color-bg-card)]">
                <span aria-hidden="true" className="h-2 bg-[var(--color-bg-tint)] lg:h-[0.8rem]">
                  <span className={`block h-full ${stageColours[index] ?? stageColours[2]}`} style={{ width: `${item.level}%` }} />
                </span>
                <div className="flex flex-1 flex-col p-6 lg:p-[3.2rem]">
                  <span className="w-fit rounded-sm bg-[var(--color-ink)] px-3 py-1 font-sans text-[0.75rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">{item.stage}</span>
                  <h3 className="mt-4 font-display text-[1.25rem] font-semibold text-[var(--color-ink)] lg:mt-[2.4rem] lg:text-[1.9rem]">{item.title}</h3>
                  <p className="mt-2 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{item.text}</p>
                  <p className="mt-auto pt-5 lg:pt-[2.8rem]">
                    <span className="flex gap-2.5 rounded-sm bg-[var(--color-bg-tint)] px-4 py-3 font-sans text-[0.88rem] leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:px-[1.8rem] lg:py-[1.6rem] lg:text-[1.2rem]">
                      <Icon name="PiWrench" className="mt-px size-4 shrink-0 text-[var(--color-brand-deep)] lg:size-[1.8rem]" />
                      <span>
                        <strong className="font-semibold">{data.actionLabel}</strong> {item.action}
                      </span>
                    </span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
