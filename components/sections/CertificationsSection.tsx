import Image from "next/image";
import type { CertificationsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * Certifications and safety on the light page. From 1024px up the photo on the right as a wide rounded frame with a
 * green "verified" seal over its corner, and on the left the heading over the certificates as a two-column list of
 * rows: a navy shield-like icon tile, the title and the text, split by thin lines.
 * Phones and tablets: the heading, the photo, then the list (one column on phones).
 */
export const CertificationsSection = ({ data }: { data?: CertificationsData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_52rem] lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:mt-[4rem] lg:gap-x-[4rem]">
            {data.items.map((item) => (
              <li key={item.id} data-reveal className="flex gap-4 border-b border-[var(--color-border-strong)] py-5 lg:gap-[1.8rem] lg:border-b-[0.0625rem] lg:py-[2.6rem]">
                <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-ink)] text-[var(--color-brand)] lg:size-[4.8rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.65rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.9rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[1.95rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative order-first lg:order-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm lg:aspect-[60/68]">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
          </div>
          <span className="absolute -bottom-4 left-4 grid size-24 place-items-center rounded-sm border-4 border-[var(--color-bg-main)] bg-[var(--color-leaf)] text-[var(--color-white)] lg:-bottom-[3rem] lg:-left-[3rem] lg:size-[14rem] lg:border-[0.8rem]">
            <Icon name="PiSealCheckFill" className="size-10 lg:size-[4.8rem]" />
          </span>
        </div>
      </div>
    </section>
  );
};
