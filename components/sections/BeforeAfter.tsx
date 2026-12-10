import type { BeforeAfterData } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: BeforeAfterData;
};

/**
 * "See the difference" on the light page. From 1024px up the heading on the left with three figures stacked under it,
 * each in a white card with a blue bar on its left; on the right a wide before / after picture of the same panels
 * (dusty on the left of the line, freshly cleaned on the right) that the visitor drags.
 * Phones and tablets: the heading, the picture, then the figures in a row (one column on small phones).
 */
export const BeforeAfter = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[44rem_1fr] lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <dl className="mt-8 hidden space-y-4 lg:mt-[4rem] lg:block lg:space-y-[1.6rem]">
            {data.stats.map((stat) => (
              <div
                key={stat.id}
                data-reveal
                className="flex flex-row-reverse items-center justify-end gap-[2rem] rounded-sm border-l-[0.4rem] border-[var(--color-brand)] bg-[var(--color-bg-card)] px-[2.4rem] py-[2rem]"
              >
                <dt className="font-sans text-[1.25rem] leading-[1.9rem] text-[var(--color-text-soft)]">{stat.label}</dt>
                <dd className="w-[16rem] shrink-0 whitespace-nowrap font-display text-[3rem] font-bold leading-none tracking-[-0.03em] text-[var(--color-ink)]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="min-w-0">
          <CompareSlider
            firstImage={data.beforeImage}
            firstImageAlt={data.beforeImageAlt}
            secondImage={data.afterImage}
            secondImageAlt={data.afterImageAlt}
            firstLabel={data.beforeLabel}
            secondLabel={data.afterLabel}
            handleLabel={data.handleLabel}
            className="aspect-[4/3] rounded-sm sm:aspect-[16/10] lg:aspect-[4/3]"
          />
          <dl className="mt-5 grid gap-3 sm:grid-cols-3 lg:hidden">
            {data.stats.map((stat) => (
              <div key={stat.id} className="flex flex-col-reverse justify-end rounded-sm border-l-4 border-[var(--color-brand)] bg-[var(--color-bg-card)] px-4 py-3">
                <dt className="mt-1 font-sans text-[0.85rem] leading-snug text-[var(--color-text-soft)]">{stat.label}</dt>
                <dd className="whitespace-nowrap font-display text-[1.6rem] font-bold leading-none text-[var(--color-ink)]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
