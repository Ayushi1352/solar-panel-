import Image from "next/image";
import Link from "next/link";
import type { ServiceDetailItem, ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The opening of a service page, on the light page. From 1024px up the words on the left: the heading, the text, the
 * key points with amber checks and the amber button. On the right the service photo in a tall frame, the service's icon
 * on a navy tile over its top left corner, and under the photo a strip of three figures in a white card that overlaps
 * its foot. Phones and tablets: the photo with its figures first, then the words.
 */
export const ServiceOverview = ({ data, service }: { data?: ServiceDetailItem["overview"]; service?: ServiceItem }) => {
  if (!data || !service) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul data-reveal className="mt-7 space-y-3 lg:mt-[3.6rem] lg:space-y-[1.6rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-sans text-[0.95rem] font-medium leading-snug text-[var(--color-ink)] lg:gap-[1.2rem] lg:text-[1.3rem] lg:leading-[2rem]">
                <Icon name="PiCheckCircleFill" className="mt-px size-5 shrink-0 text-[var(--color-brand)] lg:size-[2.2rem]" />
                {point}
              </li>
            ))}
          </ul>
          <Link data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 rounded-sm max-[400px]:w-full lg:mt-[4rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
        </div>

        <div data-reveal className="relative order-first pb-16 lg:order-none lg:pb-[4rem]">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[66/58]">
            <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 35vw, 100vw" className="object-cover" />
          </div>
          <span className="absolute left-4 top-4 grid size-14 place-items-center rounded-sm bg-[var(--color-ink)] text-[var(--color-brand)] lg:left-[3rem] lg:top-[3rem] lg:size-[4.8rem]">
            <Icon name={service.icon} className="size-7 lg:size-[3.8rem]" />
          </span>
          <dl className="absolute inset-x-3 bottom-0 grid grid-cols-3 rounded-sm bg-[var(--color-bg-card)] sm:inset-x-6 lg:inset-x-[4rem]">
            {data.highlights.map((item, index) => (
              <div key={item.id} className={`flex min-w-0 flex-col-reverse justify-end p-3 text-center sm:p-4 lg:p-[2.4rem] ${index ? "border-l border-[var(--color-border)] lg:border-l-[0.0625rem]" : ""}`}>
                <dt className="mt-1 font-sans text-[0.7rem] leading-tight text-[var(--color-text-muted)] sm:text-[0.8rem] lg:mt-[0.6rem] lg:text-[1.1rem]">{item.label}</dt>
                <dd className="font-display text-[1.25rem] font-bold leading-none text-[var(--color-ink)] sm:text-[1.6rem] lg:text-[2.6rem]">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
