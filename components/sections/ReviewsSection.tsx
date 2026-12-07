import Image from "next/image";
import type { ReviewsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * Every review, on the light page. From 1024px up a navy rating summary on the left (sticky): the average in large
 * amber figures, the stars, the count, and one bar per star level filled in amber; on the right the heading and the
 * reviews as a two-column masonry of white cards (stars and the service chip, the words, then the photo, name and role).
 * Phones and tablets: the heading, the summary, then the cards in one column (two on tablets).
 */
export const ReviewsSection = ({ data }: { data?: ReviewsData }) => {
  if (!data) return null;
  const summary = data.summary;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[46rem_1fr] lg:gap-[6rem]`}>
        <div className="min-w-0 lg:order-last">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 gap-5 sm:columns-2 lg:mt-[4rem] lg:gap-[2.4rem]">
            {data.items.map((item) => (
              <li key={item.id} data-reveal className="mb-5 break-inside-avoid rounded-sm bg-[var(--color-bg-card)] p-5 sm:p-6 lg:mb-[2.4rem] lg:p-[3.2rem]">
                <figure>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Stars count={item.stars} />
                    <span className="rounded-sm bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-sans text-[0.72rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.02rem]">{item.service}</span>
                  </div>
                  <blockquote className="mt-4 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text)] lg:mt-[2rem] lg:text-[1.35rem] lg:leading-[2.3rem]">“{item.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[2.4rem] lg:gap-[1.4rem] lg:border-t-[0.0625rem] lg:pt-[2.4rem]">
                    <span className="relative size-11 shrink-0 overflow-hidden rounded-full lg:size-[4.8rem]">
                      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 4vw, 44px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{item.name}</span>
                      <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="h-fit rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:sticky lg:top-[12rem] lg:p-[3.2rem]">
          <p className="font-display text-[4rem] font-bold leading-none tracking-[-0.04em] text-[var(--color-brand)] lg:text-[6rem]">
            {summary.rating.toFixed(1)}
            <span className="ml-1 font-sans text-[1.1rem] font-medium tracking-normal text-[var(--color-chalk-50)] lg:text-[1.7rem]">{summary.ratingOutOf}</span>
          </p>
          <div className="mt-3 lg:mt-[1.6rem]">
            <Stars count={summary.rating} className="size-5 lg:size-[2.2rem]" />
          </div>
          <p className="mt-3 font-sans text-[0.9rem] text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:text-[1.25rem]">{summary.text}</p>
          <ul className="mt-6 space-y-3 border-t border-[var(--color-ink-line)] pt-6 lg:mt-[3.2rem] lg:space-y-[1.4rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
            {summary.bars.map((bar) => (
              <li key={bar.id} className="flex items-center gap-3 font-sans text-[0.85rem] text-[var(--color-chalk)] lg:gap-[1.4rem] lg:text-[1.2rem]">
                <span className="flex w-8 shrink-0 items-center gap-1 lg:w-[3.6rem] lg:gap-[0.4rem]">
                  {bar.label}
                  <Icon name="PiStarFill" className="size-3.5 text-[var(--color-brand)] lg:size-[1.3rem]" />
                </span>
                <span className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--color-ink-line)] lg:h-[0.8rem]">
                  <span className="block h-full rounded-full bg-[var(--color-brand)]" style={{ width: `${bar.percent}%` }} />
                </span>
                <span className="w-10 shrink-0 text-right text-[var(--color-chalk-70)] lg:w-[4.4rem]">{bar.percent}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
