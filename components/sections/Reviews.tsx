import Image from "next/image";
import type { ReviewsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: ReviewsData;
};

/**
 * Every review, on the light grey band. The heading centred, then the reviews as white cards of the same height, three
 * in a row from 1024px up (two on tablets, one on phones): a large faint quote mark in the top right, the stars and the
 * service chip, the words, then the photo, name and role at the foot. On hover a card lifts and a blue bar grows along its top.
 */
export const Reviews = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 3) * 90}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_1.6rem_4rem_var(--color-shadow)] sm:p-6 lg:border-[0.0625rem] lg:p-[3.2rem]"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--color-brand)] transition-transform duration-300 group-hover:scale-x-100 lg:h-[0.3rem]" />
              <Icon name="PiQuotesFill" className="absolute right-5 top-5 size-10 text-[var(--color-brand-soft)] lg:right-[2.8rem] lg:top-[2.8rem] lg:size-[5.6rem]" />
              <figure className="relative flex flex-1 flex-col">
                <div className="flex flex-wrap items-center gap-2 lg:gap-[1rem]">
                  <Stars count={item.stars} />
                  <span className="rounded-sm bg-[var(--color-brand-soft)] px-2.5 py-0.5 font-sans text-[0.72rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.02rem]">{item.service}</span>
                </div>
                <blockquote className="mt-4 flex-1 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text)] lg:mt-[2rem] lg:text-[1.25rem] lg:leading-[2.2rem]">“{item.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[2.4rem] lg:gap-[1.4rem] lg:border-t-[0.0625rem] lg:pt-[2.4rem]">
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full lg:size-[4.8rem]">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 4vw, 44px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.45rem]">{item.name}</span>
                    <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
