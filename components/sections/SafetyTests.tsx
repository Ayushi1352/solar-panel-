import type { SafetyTestsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The electrical safety tests as a table, on the cool tint band. The heading centred, then a white table from 768px up:
 * a navy header row, then one row per test (an amber icon tile and the test's name, what it finds, and the standard on
 * a small chip), the rows striped. Phones: each test becomes a card with the same three parts stacked.
 */
export const SafetyTests = ({ data }: { data?: SafetyTestsData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div data-reveal className="mt-10 overflow-hidden rounded-sm bg-[var(--color-bg-card)] lg:mt-[4rem]">
          <table className="w-full border-collapse text-left">
            <thead className="hidden bg-[var(--color-ink)] md:table-header-group">
              <tr>
                {[data.columns.test, data.columns.finds, data.columns.standard].map((heading) => (
                  <th key={heading} scope="col" className="px-6 py-4 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-chalk)] lg:px-[3.6rem] lg:py-[2.4rem] lg:text-[1.1rem]">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id} className="block border-b border-[var(--color-border)] p-5 last:border-b-0 even:bg-[var(--color-bg-main)] md:table-row md:p-0 lg:border-b-[0.0625rem]">
                  <th scope="row" className="block md:table-cell md:px-6 md:py-5 lg:px-[3.6rem] lg:py-[2.8rem]">
                    <span className="flex items-center gap-3 lg:gap-[1.4rem]">
                      <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                        <Icon name={item.icon} className="size-5 lg:size-[2.2rem]" />
                      </span>
                      <span className="font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.55rem]">{item.test}</span>
                    </span>
                  </th>
                  <td className="mt-3 block font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] md:table-cell md:px-6 md:py-5 lg:px-[3.6rem] lg:py-[2.8rem] lg:text-[1.22rem] lg:leading-[1.95rem]">
                    <span className="sr-only md:hidden">{data.columns.finds}: </span>
                    {item.finds}
                  </td>
                  <td className="mt-3 block md:table-cell md:px-6 md:py-5 lg:px-[3.6rem] lg:py-[2.8rem]">
                    <span className="inline-block rounded-sm bg-[var(--color-sky-soft)] px-3 py-1 font-sans text-[0.78rem] font-semibold text-[var(--color-sky)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.1rem]">
                      <span className="sr-only md:hidden">{data.columns.standard}: </span>
                      {item.standard}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
