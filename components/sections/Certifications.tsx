import Image from "next/image";
import type { CertificationsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: CertificationsData;
};

/**
 * Certifications and safety on white, kept compact. From 1024px up the heading and the certificates on the left (a
 * two-column list of rows: a small blue icon tile, the title and one line of text, split by thin lines) and the photo
 * on the right, as tall as the words. Phones and tablets: the photo first (wide), then the heading and the list (one
 * column on phones).
 */
export const Certifications = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_48rem] lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <ul className="mt-6 grid gap-x-8 border-t border-[var(--color-border)] sm:grid-cols-2 lg:mt-[3.2rem] lg:gap-x-[3.2rem]">
            {data.items.map((item) => (
              <li key={item.id} data-reveal className="flex items-start gap-3 border-b border-[var(--color-border)] py-4 lg:gap-[1.4rem] lg:py-[1.8rem]">
                <span className="grid size-10 shrink-0 place-items-center bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[4rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.4rem]">{item.title}</span>
                  <span className="mt-0.5 block font-sans text-[0.85rem] leading-[1.55] text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:text-[1.1rem] lg:leading-[1.7rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative order-first aspect-[16/9] overflow-hidden lg:order-none lg:aspect-auto lg:h-full">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
};
