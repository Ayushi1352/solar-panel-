import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: WhyData;
};

/** The colour of each reason's icon, in turn, matching the service icons */
const iconColours = ["text-[var(--color-icon-1)]", "text-[var(--color-icon-2)]", "text-[var(--color-icon-3)]", "text-[var(--color-icon-4)]"];

/**
 * "Why choose us" on white, kept compact. From 1024px up the photo on the left with a solid blue figure block over its
 * bottom left corner ("98.7% average uptime"), and on the right the heading over the four reasons in two columns: a
 * coloured line icon beside the title and one or two lines of text, split by thin lines.
 * Phones and tablets: the heading, the photo, then the reasons (two columns from 640px).
 */
export const Why = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-[6rem]`}>
        <div data-reveal className="relative order-last pb-8 lg:order-none lg:pb-[3rem]">
          <div className="relative aspect-[16/11] overflow-hidden lg:mr-[3rem]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute bottom-0 left-4 flex items-center gap-3 bg-[var(--color-brand)] px-5 py-4 text-[var(--color-white)] lg:left-[3rem] lg:gap-[1.4rem] lg:px-[2.8rem] lg:py-[2.2rem]">
            <span className="font-display text-[1.9rem] font-bold leading-none lg:text-[3.4rem]">{data.badge.value}</span>
            <span className="max-w-[9rem] font-sans text-[0.8rem] leading-snug lg:max-w-[14rem] lg:text-[1.05rem]">{data.badge.label}</span>
          </div>
        </div>

        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-6 grid border-t border-[var(--color-border)] sm:grid-cols-2 lg:mt-[3.2rem]">
            {data.items.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                className={`flex gap-4 border-b border-[var(--color-border)] py-5 lg:gap-[1.6rem] lg:py-[2.4rem] ${index % 2 ? "sm:pl-6 lg:pl-[2.8rem]" : "sm:border-r sm:pr-6 lg:pr-[2.8rem]"}`}
              >
                <Icon name={item.icon} className={`size-9 shrink-0 lg:size-[3.6rem] ${iconColours[index % iconColours.length]}`} />
                <div className="min-w-0">
                  <h3 className="font-display text-[1.02rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{item.title}</h3>
                  <p className="mt-1 font-sans text-[0.86rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.12rem] lg:leading-[1.8rem]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
