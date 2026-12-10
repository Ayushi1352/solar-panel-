import Image from "next/image";
import type { VisitStepsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: VisitStepsData;
};

/**
 * "What happens during a visit" on the light page. From 1024px up the photo on the left, tall and sticky while the
 * timeline scrolls past, with the heading over it in a white card at its foot; on the right the visit as a vertical
 * timeline: the time on a blue chip, a navy icon on the line, the title and the text. The line is a thin blue
 * gradient that fades out at the end. Phones and tablets: the heading, the photo (shorter), then the timeline.
 */
export const VisitSteps = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-[6rem]`}>
        <div className="min-w-0 lg:sticky lg:top-[12rem] lg:self-start">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div data-reveal className="relative mt-8 aspect-[16/10] overflow-hidden rounded-sm lg:mt-[4rem] lg:aspect-[64/44]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ol className="relative min-w-0">
          <span aria-hidden="true" className="absolute bottom-0 left-[1.5rem] top-0 w-[2px] bg-[linear-gradient(var(--color-brand),var(--color-brand-30),transparent)] lg:left-[3rem] lg:w-[0.2rem]" />
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 60} className="relative flex gap-5 pb-9 last:pb-0 lg:gap-[3.2rem] lg:pb-[4rem]">
              <span className="relative z-10 grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-ink)] text-[var(--color-brand)] ring-4 ring-[var(--color-bg-main)] lg:size-[4.8rem] lg:ring-[0.6rem]">
                <Icon name={item.icon} className="size-5 lg:size-[2.6rem]" />
              </span>
              <div className="min-w-0 pt-1 lg:pt-[0.6rem]">
                <span className="inline-block rounded-sm bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-sans text-[0.75rem] font-bold text-[var(--color-brand-deep)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.05rem]">{item.time}</span>
                <h3 className="mt-2 font-display text-[1.15rem] font-semibold text-[var(--color-ink)] lg:mt-[1rem] lg:text-[1.7rem]">{item.title}</h3>
                <p className="mt-1.5 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.28rem] lg:leading-[2.15rem]">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
