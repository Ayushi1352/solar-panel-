import type { ReportPreviewData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { levelStyles } from "@/components/ui/levels";

/**
 * The report every client receives, on navy. From 1024px up the heading and three points (icon rows) on the left; on
 * the right a sample report as a white sheet tilted slightly, with a second sheet peeking out behind it: the logo bar
 * (title, site and date), a health score ring with its label, and the readings as rows, each with a coloured status
 * chip; a footnote at the foot. Phones and tablets: the heading, the sheet (not tilted), then the points.
 */
export const ReportPreview = ({ data }: { data?: ReportPreviewData }) => {
  if (!data) return null;
  const report = data.report;
  const length = 2 * Math.PI * 42;

  return (
    <section className={`overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_56rem] lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <ul className="mt-8 space-y-5 lg:mt-[4rem] lg:space-y-[2.8rem]">
            {data.points.map((point) => (
              <li key={point.id} data-reveal className="flex gap-4 lg:gap-[2rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                  <Icon name={point.icon} className="size-6 lg:size-[2.6rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.8rem]">{point.title}</span>
                  <span className="mt-1 block font-sans text-[0.92rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{point.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative order-first mx-auto w-full max-w-[34rem] lg:order-none lg:max-w-none">
          <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rotate-3 rounded-sm bg-[var(--color-ink-card)] lg:translate-x-[2rem] lg:translate-y-[2rem]" />
          <div className="relative rounded-sm bg-[var(--color-bg-card)] p-5 sm:p-7 lg:-rotate-2 lg:p-[3.2rem]">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4 lg:border-b-[0.0625rem] lg:pb-[2.4rem]">
              <div className="min-w-0">
                <p className="font-display text-[1.1rem] font-bold text-[var(--color-ink)] lg:text-[1.7rem]">{report.title}</p>
                <p className="mt-1 font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:mt-[0.6rem] lg:text-[1.15rem]">
                  {report.site} · {report.date}
                </p>
              </div>
              <span className="relative size-16 shrink-0 lg:size-[4.8rem]">
                <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-bg-tint)" strokeWidth="9" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-leaf)" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(length * report.score) / 100} ${length}`} />
                </svg>
                <span className="absolute inset-0 grid place-items-center font-display text-[1.05rem] font-bold text-[var(--color-ink)] lg:text-[1.7rem]">{report.score}</span>
              </span>
            </div>
            <p className="mt-3 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-leaf)] lg:mt-[1.6rem] lg:text-[1.05rem]">{report.scoreLabel}</p>
            <dl className="mt-3 lg:mt-[1.6rem]">
              {report.rows.map((row) => {
                const colour = levelStyles(row.status);
                return (
                  <div key={row.id} className="flex items-center justify-between gap-3 border-b border-dashed border-[var(--color-border)] py-2.5 last:border-b-0 lg:border-b-[0.0625rem] lg:py-[1.4rem]">
                    <dt className="min-w-0 font-sans text-[0.85rem] text-[var(--color-text-soft)] lg:text-[1.2rem]">{row.label}</dt>
                    <dd className={`shrink-0 rounded-sm px-2.5 py-0.5 font-sans text-[0.75rem] font-semibold lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.05rem] ${colour.chip}`}>{row.value}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-4 rounded-sm bg-[var(--color-bg-tint)] px-4 py-3 font-sans text-[0.78rem] leading-snug text-[var(--color-text-soft)] lg:mt-[2rem] lg:px-[1.8rem] lg:py-[1.4rem] lg:text-[1.1rem]">{report.footnote}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
