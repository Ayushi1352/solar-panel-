import Image from "next/image";
import Link from "next/link";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, scrollMargin, sectionSpace } from "@/components/ui/layout";

/**
 * On white. From 1024px up the photos on the left and the words on the right.
 * The photos: a large faded word ("About") standing upright along the left edge, the main photo beside it, a solid blue
 * block over the photo's top left corner with the years in large figures, and a smaller photo over the bottom right
 * corner in a white frame.
 * The words: the heading, the checklist in two columns (blue checks), then the blue button beside the founder's name and
 * role (the About page itself leaves out the button, which leads to it). Phones and tablets: the photos first (the faded word hidden), then the words; one column of checks on phones.
 */
export const AboutSection = ({ data, showButton = true }: { data?: AboutData; showButton?: boolean }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`${container} grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-[7rem]`}>
        <div data-reveal className="relative mx-auto w-full max-w-[34rem] pb-12 pl-6 pt-6 sm:max-w-[40rem] lg:max-w-none lg:pb-[6rem] lg:pl-[9rem] lg:pt-[3rem]">
          <p
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 hidden select-none font-display text-[9rem] font-bold uppercase leading-none tracking-[0.04em] text-[var(--color-bg-tint)] [writing-mode:vertical-rl] rotate-180 lg:block"
          >
            {data.watermark}
          </p>
          <div className="relative aspect-[4/4.2] overflow-hidden lg:w-[82%]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 34vw, (min-width: 640px) 40rem, 90vw" className="object-cover" />
          </div>
          <div className="absolute left-0 top-0 flex size-28 flex-col justify-end bg-[var(--color-brand)] p-3 text-[var(--color-white)] sm:size-32 lg:left-[5rem] lg:size-[15rem] lg:p-[2rem]">
            <span className="font-display text-[2rem] font-bold leading-none sm:text-[2.4rem] lg:text-[4.4rem]">{data.experience.value}</span>
            <span className="mt-1 font-sans text-[0.68rem] font-medium uppercase leading-tight tracking-[0.1em] lg:mt-[0.6rem] lg:text-[1rem]">{data.experience.label}</span>
          </div>
          <div className="absolute bottom-0 right-0 aspect-[4/3] w-[48%] overflow-hidden border-[6px] border-[var(--color-bg-main)] lg:w-[46%] lg:border-[0.8rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill sizes="(min-width: 1024px) 18vw, 45vw" className="object-cover" />
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul data-reveal className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:mt-[3.2rem] lg:gap-x-[3.2rem] lg:gap-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 font-sans text-[0.95rem] font-medium leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.25rem] lg:leading-[1.9rem]">
                <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-brand)] lg:mt-[0.2rem] lg:size-[1.9rem]" />
                {point}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-[4rem] lg:gap-x-[4rem]">
            {showButton && (
              <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
                {data.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            )}
            <p className="border-l-2 border-[var(--color-brand)] pl-4 lg:border-l-[0.25rem] lg:pl-[1.6rem]">
              <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{data.founder.name}</span>
              <span className="block font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:text-[1.1rem]">{data.founder.role}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
