import Image from "next/image";
import Link from "next/link";
import type { ProjectItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * A project as a photo card: the category and the system size as small chips on top, a navy shade rising from the
 * foot with the title, the place and the result (a green chip, "+21% output"), and an amber arrow circle that turns on
 * hover while the photo zooms in slowly. `tall` makes the photo taller (the large card of the home page's mosaic).
 */
export const ProjectCard = ({ item, detailsText, tall = false }: { item: ProjectItem; detailsText: string; tall?: boolean }) => (
  <Link
    href={item.url}
    aria-label={`${item.title}, ${detailsText}`}
    className={`group relative isolate flex min-w-0 flex-col justify-end overflow-hidden rounded-sm p-5 sm:p-6 lg:p-[3rem] ${
      tall ? "min-h-[26rem] sm:min-h-[30rem] lg:h-full lg:min-h-[64rem]" : "min-h-[22rem] sm:min-h-[24rem] lg:min-h-[36rem]"
    }`}
  >
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes={tall ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw"}
      className="-z-20 object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-shade)_0%,var(--color-shade-mid)_38%,var(--color-shade-clear)_72%)]" />

    <span className="absolute left-5 right-[4.5rem] top-5 flex flex-wrap items-start gap-2 sm:left-6 sm:right-[5rem] sm:top-6 lg:left-[3rem] lg:right-[9rem] lg:top-[3rem] lg:gap-[0.8rem]">
      <span className="rounded-sm bg-[var(--color-glass-light)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-ink)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
        {item.categoryLabel}
      </span>
      <span className="rounded-sm bg-[var(--color-glass)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-chalk)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
        {item.capacity}
      </span>
    </span>
    <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] transition-transform duration-500 group-hover:rotate-45 sm:right-6 sm:top-6 lg:right-[3rem] lg:top-[3rem] lg:size-[4.6rem]">
      <Icon name="PiArrowUpRightBold" className="size-5 lg:size-[1.8rem]" />
    </span>

    <span className="inline-flex w-fit items-center gap-1.5 rounded-sm bg-[var(--color-leaf)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-white)] lg:gap-[0.5rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
      <Icon name="PiTrendUpBold" className="size-3.5 lg:size-[1.3rem]" />
      {item.result}
    </span>
    <h3 className="mt-3 font-display text-[1.3rem] font-semibold leading-snug text-[var(--color-chalk)] lg:mt-[1.4rem] lg:text-[1.9rem] lg:leading-[1.45]">{item.title}</h3>
    <span className="mt-1.5 flex items-center gap-1.5 font-sans text-[0.88rem] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:gap-[0.6rem] lg:text-[1.2rem]">
      <Icon name="PiMapPin" className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.4rem]" />
      {item.location}
    </span>
  </Link>
);
