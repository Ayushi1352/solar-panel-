import Image from "next/image";
import Link from "next/link";
import type { EmergencyCallData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The emergency call-out, on the light page. From 1024px up the words on the left: the heading, a large red phone card
 * (pulsing icon, label, the number in big figures) that calls on tap, the outlined "Book a repair" button, and three
 * figures in a row. On the right the technician photo with a white "response time" card over its corner, a red bar
 * along its top. Phones and tablets: the photo first, then the words.
 */
export const EmergencyCall = ({ data }: { data?: EmergencyCallData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_54rem] lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <a
            data-reveal
            href={data.phone.url}
            className="group mt-8 flex items-center gap-4 rounded-sm bg-[var(--color-alert)] p-4 text-[var(--color-white)] transition-transform hover:-translate-y-1 sm:p-5 lg:mt-[4rem] lg:gap-[2.4rem] lg:p-[2.8rem]"
          >
            <span className="relative grid size-14 shrink-0 place-items-center rounded-sm bg-[var(--color-white)] text-[var(--color-alert)] lg:size-[4.8rem]">
              <Icon name={data.phone.icon} className="relative size-7 lg:size-[3.4rem]" />
            </span>
            <span className="min-w-0">
              <span className="block font-sans text-[0.8rem] font-semibold uppercase tracking-[0.14em] lg:text-[1.15rem]">{data.phone.label}</span>
              <span className="mt-0.5 block break-words font-display text-[1.5rem] font-bold leading-tight sm:text-[1.8rem] lg:mt-[0.4rem] lg:text-[2.6rem]">{data.phone.text}</span>
            </span>
          </a>
          <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} mt-4 w-full rounded-sm sm:w-auto lg:mt-[2rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
          <dl data-reveal className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--color-border-strong)] pt-6 lg:mt-[4rem] lg:gap-[2.4rem] lg:border-t-[0.0625rem] lg:pt-[3.2rem]">
            {data.stats.map((stat) => (
              <div key={stat.id} className="flex min-w-0 flex-col-reverse justify-end">
                <dt className="mt-1 font-sans text-[0.75rem] leading-snug text-[var(--color-text-muted)] lg:mt-[0.6rem] lg:text-[1.15rem]">{stat.label}</dt>
                <dd className="font-display text-[1.4rem] font-bold leading-none text-[var(--color-ink)] sm:text-[1.7rem] lg:text-[2.6rem]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal className="relative order-first pb-8 lg:order-none lg:pb-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border-t-[6px] border-[var(--color-alert)] lg:aspect-[62/66] lg:border-t-[0.8rem]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 left-4 flex items-center gap-3 rounded-sm bg-[var(--color-bg-card)] p-4 lg:-left-[4rem] lg:bottom-[5rem] lg:gap-[1.6rem] lg:p-[2.8rem]">
            <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-alert-soft)] text-[var(--color-alert)] lg:size-[4.8rem]">
              <Icon name="PiTimer" className="size-6 lg:size-[2.8rem]" />
            </span>
            <span>
              <span className="block font-display text-[1.5rem] font-bold leading-none text-[var(--color-ink)] lg:text-[2.6rem]">{data.response.value}</span>
              <span className="mt-1 block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:mt-[0.6rem] lg:text-[1.15rem]">{data.response.label}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
