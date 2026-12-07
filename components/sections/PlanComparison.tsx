import type { PlanComparisonData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * Every plan feature side by side, on the light page. The heading centred, then a white table: the features down the
 * left, one column per plan (the middle, popular plan's column tinted amber), a green check, a faint dash or a short
 * text in each cell. On phones and small tablets the table keeps its shape and scrolls sideways inside its card, the
 * feature column staying in place.
 */
export const PlanComparison = ({ data }: { data?: PlanComparisonData }) => {
  if (!data) return null;
  const popular = Math.floor(data.plans.length / 2);

  const cell = (value: string | boolean) =>
    value === true ? (
      <Icon name="PiCheckCircleFill" className="mx-auto size-5 text-[var(--color-leaf)] lg:size-[2.2rem]" />
    ) : value === false ? (
      <Icon name="PiMinusBold" className="mx-auto size-4 text-[var(--color-border-strong)] lg:size-[1.8rem]" />
    ) : (
      <span className="font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:text-[1.2rem]">{value}</span>
    );

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div data-reveal className="relative mt-10 overflow-x-auto rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:mt-[4rem] lg:border-[0.0625rem]">
          <table className="w-full min-w-[40rem] border-collapse lg:min-w-0">
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 bg-[var(--color-bg-card)] px-5 py-5 text-left font-sans text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:px-[3.6rem] lg:py-[3rem] lg:text-[1.1rem]">
                  {data.featureLabel}
                </th>
                {data.plans.map((plan, index) => (
                  <th
                    key={plan}
                    scope="col"
                    className={`px-4 py-5 text-center font-display text-[1rem] font-semibold lg:px-[2.4rem] lg:py-[3rem] lg:text-[1.8rem] ${index === popular ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
                  >
                    {plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => (
                <tr key={row.id} className="border-t border-[var(--color-border)] lg:border-t-[0.0625rem]">
                  <th scope="row" className="sticky left-0 bg-[var(--color-bg-card)] px-5 py-4 text-left font-sans text-[0.88rem] font-medium text-[var(--color-text)] lg:px-[3.6rem] lg:py-[2.2rem] lg:text-[1.25rem]">
                    {row.feature}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={`${row.id}-${data.plans[index]}`} className={`px-4 py-4 text-center lg:px-[2.4rem] lg:py-[2.2rem] ${index === popular ? "bg-[var(--color-brand-soft)]" : ""}`}>
                      {cell(value)}
                      {typeof value === "boolean" && <span className="sr-only">{value ? "✓" : "—"}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
