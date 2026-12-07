import Image from "next/image";
import type { DroneReportData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { levelStyles } from "@/components/ui/levels";

/**
 * A sample of the drone report, on the cool tint band. The heading on the left and, from 1024px up, the list of what the
 * client receives on the right of it. Then the aerial photo of a solar farm with four yellow corner marks like a camera frame and numbered pins coloured by severity, each with its finding on a small white card;
 * beside the photo a navy report card with the survey's figures as rows. Phones and tablets: the photo, then the card;
 * on phones the pins show only their numbers and the findings are listed under the photo instead.
 */
export const DroneReport = ({ data }: { data?: DroneReportData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <div className="grid gap-6 lg:grid-cols-[1fr_52rem] lg:items-end lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          <ul data-reveal className="grid gap-2.5 sm:grid-cols-2 lg:gap-[1.2rem]">
            {data.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2.5 rounded-sm bg-[var(--color-bg-card)] px-4 py-3 font-sans text-[0.88rem] font-medium text-[var(--color-ink)] lg:gap-[1rem] lg:px-[1.8rem] lg:py-[1.4rem] lg:text-[1.2rem]">
                <Icon name="PiFileArrowDown" className="size-5 shrink-0 text-[var(--color-brand-deep)] lg:size-[2rem]" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="mt-10 grid gap-5 lg:mt-[4rem] lg:grid-cols-[1fr_44rem] lg:gap-[2.4rem]">
          <div className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[58rem]">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
              <span aria-hidden="true" className="absolute inset-0 bg-[var(--color-shade-soft)]" />
              {/* the survey frame: four yellow corner marks */}
              <span aria-hidden="true" className="absolute inset-4 lg:inset-[3rem]">
                {["left-0 top-0 border-l-2 border-t-2", "right-0 top-0 border-r-2 border-t-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map((corner) => (
                  <span key={corner} className={`absolute size-6 border-[var(--color-brand)] lg:size-[4rem] ${corner}`} />
                ))}
              </span>
              {data.markers.map((marker, index) => {
                const colour = levelStyles(marker.level);
                return (
                  <span key={marker.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${marker.x}%`, top: `${marker.y}%` }}>
                    <span className={`grid size-7 place-items-center rounded-sm border-2 border-[var(--color-white)] font-sans text-[0.75rem] font-bold text-[var(--color-white)] shadow-lg lg:size-[3.6rem] lg:border-[0.2rem] lg:text-[1.2rem] ${colour.dot}`}>
                      {index + 1}
                    </span>
                    <span className={`absolute top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-sm bg-[var(--color-bg-card)] px-2.5 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-ink)] shadow-lg sm:block ${marker.x > 55 ? "right-full mr-2 lg:mr-[1rem]" : "left-full ml-2 lg:ml-[1rem]"} lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.1rem]`}>
                      {marker.label}
                    </span>
                  </span>
                );
              })}
            </div>
            <ol className="mt-3 space-y-1.5 sm:hidden">
              {data.markers.map((marker, index) => (
                <li key={marker.id} className="flex items-center gap-2 font-sans text-[0.85rem] text-[var(--color-ink)]">
                  <span className={`grid size-5 shrink-0 place-items-center rounded-sm text-[0.65rem] font-bold text-[var(--color-white)] ${levelStyles(marker.level).dot}`}>{index + 1}</span>
                  {marker.label}
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:p-[3.2rem]">
            <p className="flex items-center gap-3 font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:gap-[1.2rem] lg:text-[1.7rem]">
              <Icon name="PiDrone" className="size-6 text-[var(--color-brand)] lg:size-[2.8rem]" />
              {data.report.title}
            </p>
            <dl className="mt-5 lg:mt-[2.8rem]">
              {data.report.rows.map((row) => (
                <div key={row.id} className="flex items-baseline justify-between gap-4 border-b border-[var(--color-ink-line)] py-3.5 last:border-b-0 lg:border-b-[0.0625rem] lg:py-[1.8rem]">
                  <dt className="font-sans text-[0.88rem] text-[var(--color-chalk-70)] lg:text-[1.22rem]">{row.label}</dt>
                  <dd className="text-right font-display text-[1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.6rem]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
