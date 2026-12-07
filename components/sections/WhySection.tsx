import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * "Why choose us" on navy, with a large faint sun outline turning slowly behind the top right.
 * The heading centred, then from 1024px up three columns: the first two features on the left, the photo in the middle as a
 * tall arch (rounded top) with an amber figure card ("98.7% uptime") over its foot, and the last two features on the
 * right. Each feature: an amber icon in an outlined square, the title and the text; they light up with an amber
 * border on hover.
 * Phones and tablets: the heading, the photo, then the four features (two by two from 640px).
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;
  const half = Math.ceil(data.items.length / 2);

  const feature = (item: WhyData["items"][number], index: number) => (
    <li
      key={item.id}
      data-reveal
      data-reveal-delay={(index % half) * 120}
      className="group rounded-sm border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 transition-colors duration-300 hover:border-[var(--color-brand)] sm:p-6 lg:border-[0.0625rem] lg:p-[3.2rem]"
    >
      <span className="grid size-12 place-items-center rounded-sm border border-[var(--color-brand-30)] text-[var(--color-brand)] transition-colors duration-300 group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[4.8rem] lg:border-[0.0625rem]">
        <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
      </span>
      <h3 className="mt-4 font-display text-[1.15rem] font-semibold text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.85rem]">{item.title}</h3>
      <p className="mt-2 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.22rem] lg:leading-[2.05rem]">{item.text}</p>
    </li>
  );

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -right-24 -top-24 -z-10 size-80 animate-spin-slow text-[var(--color-chalk-6)] lg:-right-[12rem] lg:-top-[12rem] lg:size-[56rem]">
        <circle cx="100" cy="100" r="44" fill="none" stroke="currentColor" strokeWidth="2" />
        {Array.from({ length: 24 }, (_, index) => (
          <line key={index} x1="100" y1="34" x2="100" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" transform={`rotate(${index * 15} 100 100)`} />
        ))}
      </svg>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" align="center" />
        <div className="mt-10 grid gap-10 lg:mt-[4rem] lg:grid-cols-[1fr_46rem_1fr] lg:items-center lg:gap-[4rem]">
          <ul className="hidden space-y-[2.4rem] lg:block">{data.items.slice(0, half).map(feature)}</ul>

          <div data-reveal className="relative mx-auto w-full max-w-[26rem] md:max-w-[30rem] lg:max-w-none">
            <div className="relative aspect-[46/66] overflow-hidden rounded-sm border-4 border-[var(--color-ink-line)] lg:border-[0.5rem]">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 30rem, 26rem" className="object-cover" />
            </div>
            <div className="absolute inset-x-5 bottom-5 rounded-sm bg-[var(--color-brand)] p-4 text-center text-[var(--color-ink)] lg:inset-x-[2.4rem] lg:bottom-[2.4rem] lg:p-[2.4rem]">
              <p className="font-display text-[2rem] font-bold leading-none tracking-[-0.03em] lg:text-[3rem]">{data.badge.value}</p>
              <p className="mt-1 font-sans text-[0.82rem] font-semibold lg:mt-[0.8rem] lg:text-[1.2rem]">{data.badge.label}</p>
            </div>
          </div>

          {/* phones and tablets: all four features under the photo; from 1024px up the second half (the first half is left of the photo) */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">{data.items.map(feature)}</ul>
          <ul className="hidden space-y-[2.4rem] lg:block">{data.items.slice(half).map(feature)}</ul>
        </div>
      </div>
    </section>
  );
};
