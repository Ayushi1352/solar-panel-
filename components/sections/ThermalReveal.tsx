import type { ThermalRevealData } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * What the thermal camera sees, on navy. The heading centred, then a wide picture the visitor drags: the panels as the
 * eye sees them on the left of the line, the same panels as heat on the right, where the hot cells carry pulsing white
 * rings with their temperature on a small card. Under it the heat scale (cold blue to hot white) and, from 1024px up,
 * three findings side by side (one column on phones).
 */
export const ThermalReveal = ({ data }: { data?: ThermalRevealData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <div data-reveal className="mt-10 lg:mt-[4rem]">
          <CompareSlider
            firstImage={data.normalImage}
            firstImageAlt={data.normalImageAlt}
            secondImage={data.thermalImage}
            secondImageAlt={data.thermalImageAlt}
            firstLabel={data.normalLabel}
            secondLabel={data.thermalLabel}
            handleLabel={data.handleLabel}
            className="aspect-[4/3] rounded-sm sm:aspect-[16/9] lg:aspect-[16/7]"
          >
            {data.hotspots.map((spot) => (
              <span key={spot.id} className="absolute -z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${spot.x}%`, top: `${spot.y}%` }}>
                <span className="relative block size-8 lg:size-[4.8rem]">
                  <span className="absolute inset-0 rounded-full border-2 border-[var(--color-white)] lg:border-[0.2rem]" />
                </span>
                <span className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-sm bg-[var(--color-glass)] px-2 py-1 text-center font-sans text-[0.65rem] font-semibold text-[var(--color-white)] lg:mt-[1rem] lg:px-[1rem] lg:py-[0.6rem] lg:text-[1.05rem]">
                  <span className="block font-display text-[0.85rem] lg:text-[1.5rem]">{spot.temp}</span>
                  {spot.label}
                </span>
              </span>
            ))}
          </CompareSlider>
          <div aria-hidden="true" className="mt-4 flex items-center gap-3 font-sans text-[0.78rem] font-semibold text-[var(--color-chalk-70)] lg:mt-[2rem] lg:gap-[1.4rem] lg:text-[1.1rem]">
            {data.scale.cold}
            <span className="h-2 flex-1 rounded-full bg-[linear-gradient(90deg,var(--color-ink-deep),var(--color-sky),var(--color-alert),var(--color-brand),var(--color-white))] lg:h-[0.8rem]" />
            {data.scale.hot}
          </div>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-[4rem] lg:gap-[2.4rem]">
          {data.findings.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 100} className="flex gap-4 rounded-sm border border-[var(--color-ink-line)] p-5 lg:gap-[1.8rem] lg:border-[0.0625rem] lg:p-[3rem]">
              <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--color-brand-12)] text-[var(--color-brand)] lg:size-[4.8rem]">
                <Icon name={item.icon} className="size-5 lg:size-[2.4rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{item.title}</span>
                <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
