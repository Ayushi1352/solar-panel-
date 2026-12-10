import Image from "next/image";
import type { ProjectDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { introSize, titleSize } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ProjectDetailData;
};

/**
 * A case study, on the light page.
 * The wide project photo first, then from 1024px up two columns: on the left the label, the title, the text, the three
 * blocks (problem, what we did, outcome) as three white cards of the same height, each with a thin border and a blue
 * icon, the project timeline (each step's time, title and line of text beside a blue icon on a thin line) and the client's words in a navy quote card; on the right a sticky navy info card
 * (client, location, system size, service, duration, each with its icon).
 * Phones and tablets: the photo, the info card, then the rest in order.
 */
export const ProjectDetail = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/8] lg:aspect-[160/62]">
          <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1920px) 1600px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-[4rem] lg:grid-cols-[1fr_46rem] lg:gap-[6rem]">
          <aside className="min-w-0 lg:order-last">
            <div data-reveal className="rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:sticky lg:top-[12rem] lg:p-[3.2rem]">
              <p className="font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{data.info.title}</p>
              <dl className="mt-4 lg:mt-[2.4rem]">
                {data.info.items.map((row) => (
                  <div key={row.id} className="flex items-center gap-4 border-b border-[var(--color-ink-line)] py-3.5 last:border-b-0 lg:gap-[1.6rem] lg:border-b-[0.0625rem] lg:py-[2rem]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[var(--color-ink-card)] text-[var(--color-brand)] lg:size-[4.8rem]">
                      <Icon name={row.icon} className="size-5 lg:size-[2.2rem]" />
                    </span>
                    <div className="min-w-0">
                      <dt className="font-sans text-[0.75rem] text-[var(--color-chalk-50)] lg:text-[1.05rem]">{row.label}</dt>
                      <dd className="font-display text-[1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{row.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="min-w-0">
            <div data-reveal>
              <SectionLabel label={data.label} />
              <h2 className={`mt-3 font-display font-semibold tracking-[-0.01em] text-[var(--color-ink)] lg:mt-[1.4rem] ${titleSize}`}>{data.title}</h2>
              <p className={`mt-3 whitespace-pre-line font-sans text-[var(--color-text-soft)] lg:mt-[1.4rem] ${introSize}`}>{data.text}</p>
            </div>

            <ul className="mt-8 grid items-stretch gap-4 md:grid-cols-3 lg:mt-[4rem] lg:gap-[2rem]">
              {data.blocks.map((block) => (
                <li key={block.id} data-reveal className="flex h-full flex-col rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] p-5 shadow-[0_1rem_3rem_var(--color-shadow-soft)] lg:border-[0.0625rem] lg:p-[3rem]">
                  <span className="grid size-11 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                    <Icon name={block.icon} className="size-5 lg:size-[2.4rem]" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:mt-[2rem] lg:text-[1.7rem]">{block.title}</h3>
                  <p className="mt-2 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{block.text}</p>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-8 rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] p-5 shadow-[0_1rem_3rem_var(--color-shadow-soft)] lg:mt-[4rem] lg:border-[0.0625rem] lg:p-[3.2rem]">
              <p className="font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]">{data.timeline.title}</p>
              <ol className="mt-5 lg:mt-[2.8rem]">
                {data.timeline.items.map((step, index) => {
                  const last = index === data.timeline.items.length - 1;
                  return (
                    <li key={step.id} className="relative flex gap-4 pb-6 last:pb-0 lg:gap-[2.4rem] lg:pb-[3.2rem]">
                      {!last && <span aria-hidden="true" className="absolute left-5 top-10 h-[calc(100%-2.5rem)] w-[2px] bg-[var(--color-border)] lg:left-[2.4rem] lg:top-[4.8rem] lg:h-[calc(100%-4.8rem)] lg:w-[0.2rem]" />}
                      <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                        <Icon name={step.icon} className="size-5 lg:size-[2.2rem]" />
                      </span>
                      <span className="min-w-0 pt-1 lg:pt-[0.4rem]">
                        <span className="block font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-deep)] lg:text-[1rem]">{step.when}</span>
                        <span className="mt-1 block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:mt-[0.6rem] lg:text-[1.5rem]">{step.title}</span>
                        <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[2rem]">{step.text}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <figure data-reveal className="relative mt-8 overflow-hidden rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:mt-[4rem] lg:p-[3.2rem]">
              <Icon name="PiQuotesFill" className="absolute right-5 top-5 size-12 text-[var(--color-brand-30)] lg:right-[3.6rem] lg:top-[3.6rem] lg:size-[4.8rem]" />
              <blockquote className="relative font-display text-[1.1rem] leading-[1.6] text-[var(--color-chalk)] lg:text-[1.7rem] lg:leading-[1.45]">“{data.quote.text}”</blockquote>
              <figcaption className="mt-5 font-sans text-[0.88rem] lg:mt-[2.4rem] lg:text-[1.25rem]">
                <span className="font-semibold text-[var(--color-brand)]">{data.quote.name}</span>
                <span className="text-[var(--color-chalk-70)]"> · {data.quote.role}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
