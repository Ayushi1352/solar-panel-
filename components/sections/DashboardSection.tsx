import type { DashboardData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { levelStyles } from "@/components/ui/levels";

/**
 * A live monitoring dashboard as clients see it, on the cool tint band. The heading centred, then a navy "screen" with a
 * window bar (three dots, the plant's name and a pulsing green "Live" chip). Inside: four KPI tiles (icon, label,
 * value, a green or red trend), then from 1024px up a bar chart of the week (a faint bar for the expected units and an
 * amber bar for the actual ones, side by side for each day) beside the list of alerts, each with its coloured dot and
 * time. Phones: the tiles two by two, then the chart, then the alerts.
 */
export const DashboardSection = ({ data }: { data?: DashboardData }) => {
  if (!data) return null;
  const peak = Math.max(...data.chart.days.flatMap((day) => [day.expected, day.actual]));

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div data-reveal className="mt-10 overflow-hidden rounded-sm bg-[var(--color-ink)] lg:mt-[4rem]">
          <div className="flex items-center gap-3 border-b border-[var(--color-ink-line)] px-4 py-3 lg:gap-[1.6rem] lg:border-b-[0.0625rem] lg:px-[3.2rem] lg:py-[2rem]">
            <span aria-hidden="true" className="flex gap-1.5 lg:gap-[0.6rem]">
              <span className="size-2.5 rounded-full bg-[var(--color-alert)] lg:size-[1.1rem]" />
              <span className="size-2.5 rounded-full bg-[var(--color-brand)] lg:size-[1.1rem]" />
              <span className="size-2.5 rounded-full bg-[var(--color-leaf)] lg:size-[1.1rem]" />
            </span>
            <p className="min-w-0 flex-1 truncate font-sans text-[0.85rem] font-semibold text-[var(--color-chalk)] lg:text-[1.3rem]">{data.title2}</p>
            <span className="flex items-center gap-1.5 rounded-sm bg-[var(--color-leaf-12)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-leaf)] lg:gap-[0.6rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
              <span className="size-1.5 animate-pulse rounded-full bg-[var(--color-leaf)] lg:size-[0.7rem]" />
              {data.liveLabel}
            </span>
          </div>

          <div className="p-4 sm:p-6 lg:p-[3.2rem]">
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-[2rem]">
              {data.kpis.map((kpi) => (
                <li key={kpi.id} className="min-w-0 rounded-sm bg-[var(--color-ink-card)] p-4 lg:p-[2.4rem]">
                  <span className="flex items-center gap-2 font-sans text-[0.75rem] text-[var(--color-chalk-70)] lg:gap-[0.8rem] lg:text-[1.1rem]">
                    <Icon name={kpi.icon} className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.8rem]" />
                    <span className="truncate">{kpi.label}</span>
                  </span>
                  <span className="mt-2 block font-display text-[1.35rem] font-bold leading-none text-[var(--color-chalk)] sm:text-[1.6rem] lg:mt-[1.2rem] lg:text-[2.6rem]">{kpi.value}</span>
                  <span className={`mt-2 flex items-center gap-1 font-sans text-[0.72rem] font-semibold lg:mt-[1rem] lg:gap-[0.4rem] lg:text-[1.05rem] ${kpi.good ? "text-[var(--color-leaf)]" : "text-[var(--color-alert)]"}`}>
                    <Icon name={kpi.good ? "PiTrendUpBold" : "PiTrendDownBold"} className="size-3.5 lg:size-[1.4rem]" />
                    {kpi.trend}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-3 grid gap-3 lg:mt-[2rem] lg:grid-cols-[1fr_44rem] lg:gap-[2rem]">
              <div className="min-w-0 rounded-sm bg-[var(--color-ink-card)] p-4 lg:p-[2.8rem]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-[0.95rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{data.chart.title}</p>
                  <p className="flex gap-4 font-sans text-[0.7rem] text-[var(--color-chalk-70)] lg:gap-[1.6rem] lg:text-[1.05rem]">
                    <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
                      <span className="size-2.5 rounded-sm bg-[var(--color-chalk-30)] lg:size-[1rem]" />
                      {data.chart.expectedLabel}
                    </span>
                    <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
                      <span className="size-2.5 rounded-sm bg-[var(--color-brand)] lg:size-[1rem]" />
                      {data.chart.actualLabel}
                    </span>
                  </p>
                </div>
                <ul className="mt-5 flex h-44 items-end gap-2 sm:gap-3 lg:mt-[3rem] lg:h-[24rem] lg:gap-[2rem]">
                  {data.chart.days.map((day) => (
                    <li key={day.id} className="flex h-full min-w-0 flex-1 flex-col items-center gap-2 lg:gap-[1rem]">
                      <span className="flex w-full flex-1 items-end justify-center gap-0.5 lg:gap-[0.4rem]">
                        <span className="w-1/2 max-w-4 rounded-t bg-[var(--color-chalk-30)] lg:max-w-[2.4rem]" style={{ height: `${(day.expected / peak) * 100}%` }} />
                        <span
                          className={`w-1/2 max-w-4 rounded-t lg:max-w-[2.4rem] ${day.actual < day.expected * 0.85 ? "bg-[var(--color-alert)]" : "bg-[var(--color-brand)]"}`}
                          style={{ height: `${(day.actual / peak) * 100}%` }}
                        />
                      </span>
                      <span className="font-sans text-[0.68rem] text-[var(--color-chalk-70)] lg:text-[1rem]">{day.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 rounded-sm bg-[var(--color-ink-card)] p-4 lg:p-[2.8rem]">
                <p className="font-display text-[0.95rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{data.alerts.title}</p>
                <ul className="mt-3 lg:mt-[1.6rem]">
                  {data.alerts.items.map((alert) => (
                    <li key={alert.id} className="flex items-start gap-3 border-b border-[var(--color-ink-line)] py-3 last:border-b-0 lg:gap-[1.2rem] lg:border-b-[0.0625rem] lg:py-[1.6rem]">
                      <span className={`mt-1.5 size-2 shrink-0 rounded-full lg:mt-[0.7rem] lg:size-[0.9rem] ${levelStyles(alert.level).dot}`} />
                      <span className="min-w-0 flex-1 font-sans text-[0.85rem] leading-snug text-[var(--color-chalk)] lg:text-[1.2rem]">{alert.title}</span>
                      <span className="shrink-0 font-sans text-[0.72rem] text-[var(--color-chalk-50)] lg:text-[1rem]">{alert.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
