import Image from "next/image";
import Link from "next/link";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, darkButtonClass } from "@/components/ui/buttonStyles";
import { container, scrollMargin, sectionSpace } from "@/components/ui/layout";

/**
 * On the light page. From 1024px up the photos on the left and the words on the right.
 * The photos: the technician on a roof tall, with a smaller close-up of hands checking the wiring over its bottom right
 * corner in a thick light frame, and an amber disc over the top right corner with the years in the middle and a ring of
 * small words turning slowly around them. A dotted amber square peeks out behind the top left.
 * The words: the heading, the checklist in two columns (amber check circles), then the navy button beside the founder's
 * name and role after a short amber line.
 * Phones and tablets: the photos first (same shape, smaller), then the words; the checklist is one column on phones.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`${container} grid gap-14 lg:grid-cols-[54rem_1fr] lg:items-center lg:gap-[6rem]`}>
        <div data-reveal className="relative mx-auto w-full max-w-[34rem] pb-14 pr-10 sm:max-w-[38rem] lg:max-w-none lg:pb-[4rem] lg:pr-[9rem]">
          <div className="relative aspect-[5/6] overflow-hidden rounded-sm">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 34rem, 90vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 aspect-[9/7] w-[55%] overflow-hidden rounded-sm border-[6px] border-[var(--color-bg-main)] lg:border-[1rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
          </div>
          <div className="absolute right-0 top-6 grid size-28 place-items-center rounded-full bg-[var(--color-brand)] text-[var(--color-white)] sm:size-32 lg:top-[5rem] lg:size-[15rem]">
            <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0">
              <defs>
                <path id={`ring-${data.id}`} d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" />
              </defs>
              <text className="fill-current font-sans text-[8.4px] font-semibold uppercase tracking-[0.22em]">
                <textPath href={`#ring-${data.id}`}>{data.experience.ring}</textPath>
              </text>
            </svg>
            <span className="text-center">
              <span className="block font-display text-[1.6rem] font-bold leading-none sm:text-[1.9rem] lg:text-[2.6rem]">{data.experience.value}</span>
              <span className="mt-0.5 block font-sans text-[0.55rem] font-bold uppercase tracking-[0.1em] lg:mt-[0.3rem] lg:text-[0.9rem]">{data.experience.label}</span>
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul data-reveal className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:mt-[4rem] lg:gap-x-[3.2rem] lg:gap-y-[2rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-sans text-[0.95rem] font-medium leading-snug text-[var(--color-ink)] lg:gap-[1.2rem] lg:text-[1.3rem] lg:leading-[2rem]">
                <span className="grid size-6 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[2.4rem]">
                  <Icon name="PiCheckBold" className="size-3.5 lg:size-[1.3rem]" />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-[var(--color-border-strong)] pt-8 lg:mt-[4rem] lg:gap-x-[4rem] lg:border-t-[0.0625rem] lg:pt-[4rem]">
            <Link href={data.buttonUrl} className={`${darkButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
            <p className="flex items-center gap-4 lg:gap-[1.6rem]">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[var(--color-brand)] lg:h-[0.15rem] lg:w-[4rem]" />
              <span>
                <span className="block font-display text-[1.1rem] font-semibold italic text-[var(--color-ink)] lg:text-[1.6rem]">{data.founder.name}</span>
                <span className="block font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:text-[1.15rem]">{data.founder.role}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
