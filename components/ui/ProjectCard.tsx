import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: ProjectItem;
  detailsText: string;
};

/**
 * A project as a tall photo card with nothing written over the photo, and a blue bar along the foot with the category, the title and the place. On
 * hover the photo zooms in slowly and an arrow slides into the bar. The title always takes two lines, so the bars of a
 * row of cards line up.
 */
export const ProjectCard = ({ item, detailsText }: Props) => (
  <Link href={item.url} aria-label={`${item.title}, ${detailsText}`} className="group relative isolate flex aspect-[3/4] h-full w-full min-w-0 flex-col justify-end overflow-hidden bg-[var(--color-ink)]">
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,var(--color-shade-soft),var(--color-shade-clear)_40%)]" />

    <span className="flex items-end justify-between gap-3 bg-[var(--color-brand)] p-4 text-[var(--color-white)] lg:p-[2.4rem]">
      <span className="min-w-0">
        <span className="block font-sans text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[var(--color-chalk-70)] lg:text-[0.95rem]">{item.categoryLabel}</span>
        <span className="mt-1 line-clamp-2 block min-h-[2.75em] font-display text-[1.05rem] font-semibold leading-snug lg:mt-[0.6rem] lg:text-[1.6rem]">{item.title}</span>
        <span className="mt-1 flex items-center gap-1.5 font-sans text-[0.8rem] text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:gap-[0.5rem] lg:text-[1.1rem]">
          <Icon name="PiMapPin" className="size-3.5 shrink-0 lg:size-[1.3rem]" />
          {item.location}
        </span>
      </span>
      <Icon name="PiArrowUpRightBold" className="size-5 shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 lg:size-[2rem]" />
    </span>
  </Link>
);
