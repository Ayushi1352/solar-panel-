import type { CleaningMethodsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: CleaningMethodsData;
};

/**
 * The cleaning methods compared, on the cool tint band. The heading centred, then one card per method (three in a row
 * from 1024px up): a navy top with the blue icon, the name and an optional blue tag ("Most popular"), and a white
 * body with the text, the water used and the time taken as two figures side by side, and "Best for" in a light tint box.
 */
export const CleaningMethods = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.8rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 120} className="flex min-w-0 flex-col overflow-hidden rounded-sm bg-[var(--color-bg-card)]">
              <div className="relative flex items-center gap-4 bg-[var(--color-ink)] p-5 sm:p-6 lg:gap-[2rem] lg:p-[3.2rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.8rem]" />
                </span>
                <h3 className={`min-w-0 font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem] ${item.tag ? "pt-3 lg:pt-[1.6rem]" : ""}`}>{item.title}</h3>
                {item.tag && (
                  <span className="absolute right-4 top-0 rounded-sm bg-[var(--color-brand)] px-2.5 py-1 font-sans text-[0.68rem] font-bold uppercase tracking-[0.1em] text-[var(--color-ink)] lg:right-[2.4rem] lg:px-[1rem] lg:py-[0.5rem] lg:text-[0.95rem]">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-[3.2rem]">
                <p className="font-sans text-[0.93rem] leading-[1.7] text-[var(--color-text-soft)] lg:text-[1.25rem] lg:leading-[2.1rem]">{item.text}</p>
                <dl className="mt-5 grid grid-cols-2 gap-3 lg:mt-[2.8rem] lg:gap-[1.4rem]">
                  {[
                    { label: data.waterLabel, value: item.water, icon: "PiDrop" },
                    { label: data.timeLabel, value: item.time, icon: "PiTimer" },
                  ].map((figure) => (
                    <div key={figure.label} className="flex flex-col-reverse justify-end rounded-sm border border-[var(--color-border)] p-3 lg:border-[0.0625rem] lg:p-[1.8rem]">
                      <dt className="mt-1 font-sans text-[0.75rem] text-[var(--color-text-muted)] lg:mt-[0.5rem] lg:text-[1.05rem]">{figure.label}</dt>
                      <dd className="flex items-center gap-1.5 font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:gap-[0.6rem] lg:text-[1.6rem]">
                        <Icon name={figure.icon} className="size-4 text-[var(--color-sky)] lg:size-[1.6rem]" />
                        {figure.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-auto pt-5 lg:pt-[2.8rem]">
                  <span className="block rounded-sm bg-[var(--color-brand-soft)] px-4 py-3 font-sans text-[0.88rem] leading-snug text-[var(--color-ink)] lg:px-[1.8rem] lg:py-[1.4rem] lg:text-[1.2rem]">
                    <strong className="font-semibold">{data.bestForLabel}</strong> {item.bestFor}
                  </span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
