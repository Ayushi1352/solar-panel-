import type { SafetyTipsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * What to do until we arrive, on the cool tint band. From 1024px up the heading on the left with a red-tinted warning
 * card under it ("Never touch…"); on the right the tips as a numbered list of white rows: the number in blue,
 * an amber icon, the title and the text. Phones and tablets: the heading, the warning, then the tips.
 */
export const SafetyTips = ({ data }: { data?: SafetyTipsData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[50rem_1fr] lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div data-reveal className="mt-8 flex gap-4 rounded-sm border-2 border-[var(--color-alert)] bg-[var(--color-alert-soft)] p-5 lg:mt-[4rem] lg:gap-[2rem] lg:border-[0.15rem] lg:p-[3.2rem]">
            <Icon name={data.warning.icon} className="size-8 shrink-0 text-[var(--color-alert)] lg:size-[4rem]" />
            <span className="min-w-0">
              <span className="block font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]">{data.warning.title}</span>
              <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.25rem] lg:leading-[2.05rem]">{data.warning.text}</span>
            </span>
          </div>
        </div>
        <ol className="min-w-0 space-y-3 lg:space-y-[1.6rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 80} className="flex items-start gap-4 rounded-sm bg-[var(--color-bg-card)] p-5 lg:gap-[2.4rem] lg:p-[3rem]">
              <span aria-hidden="true" className="w-7 shrink-0 font-display text-[1.1rem] font-bold leading-none text-[var(--color-brand)] lg:w-[3.2rem] lg:text-[1.6rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)] lg:size-[4.8rem]">
                <Icon name={item.icon} className="size-5 lg:size-[2.4rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.7rem]">{item.title}</span>
                <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.22rem] lg:leading-[2rem]">{item.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
