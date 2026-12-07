import type { ComparisonData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * "DIY vs professional" on the light page. The heading centred, then a comparison in three columns from 768px up: the
 * point on the left, the do-it-yourself answer in a grey column with a red cross, and the Solvexa answer in a navy
 * column with an amber check (its header has an amber crown chip). Rows split by thin lines.
 * Phones: each row becomes a small card with the point on top and the two answers stacked under it.
 */
export const ComparisonSection = ({ data }: { data?: ComparisonData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div data-reveal className="mt-10 overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:mt-[4rem] lg:border-[0.0625rem]">
          <div aria-hidden="true" className="hidden grid-cols-[1fr_1.2fr_1.2fr] md:grid">
            <p className="px-6 py-5 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.1rem]">{data.featureLabel}</p>
            <p className="bg-[var(--color-bg-tint)] px-6 py-5 font-display text-[1.05rem] font-semibold text-[var(--color-text-soft)] lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.7rem]">{data.diyTitle}</p>
            <p className="flex items-center gap-2 bg-[var(--color-ink)] px-6 py-5 font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] lg:gap-[1rem] lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.7rem]">
              <Icon name="PiCrownSimpleFill" className="size-5 text-[var(--color-brand)] lg:size-[2rem]" />
              {data.proTitle}
            </p>
          </div>
          <ul>
            {data.rows.map((row) => (
              <li key={row.id} className="grid border-t border-[var(--color-border)] first:border-t-0 md:grid-cols-[1fr_1.2fr_1.2fr] md:first:border-t lg:border-t-[0.0625rem]">
                <p className="px-5 pb-2 pt-5 font-display text-[1rem] font-semibold text-[var(--color-ink)] md:p-6 lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.5rem]">{row.label}</p>
                <p className="flex items-start gap-2.5 px-5 py-2 font-sans text-[0.9rem] leading-snug text-[var(--color-text-soft)] md:bg-[var(--color-bg-tint)] md:p-6 lg:gap-[1.2rem] lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.25rem] lg:leading-[2rem]">
                  <Icon name="PiXCircleFill" className="mt-px size-5 shrink-0 text-[var(--color-alert)] lg:size-[2rem]" />
                  <span>
                    <span className="sr-only">{data.diyTitle}: </span>
                    {row.diy}
                  </span>
                </p>
                <p className="m-3 mt-1 flex items-start gap-2.5 rounded-sm bg-[var(--color-ink)] px-4 py-3 font-sans text-[0.9rem] leading-snug text-[var(--color-chalk)] md:m-0 md:rounded-none md:p-6 lg:gap-[1.2rem] lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.25rem] lg:leading-[2rem]">
                  <Icon name="PiCheckCircleFill" className="mt-px size-5 shrink-0 text-[var(--color-brand)] lg:size-[2rem]" />
                  <span>
                    <span className="sr-only">{data.proTitle}: </span>
                    {row.pro}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
