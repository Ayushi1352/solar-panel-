import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  item: ServiceItem;
  detailsText: string;
};

/**
 * A service as a square photo card. The photo fills it with a navy fade from the foot; the service's icon sits on a
 * frosted tile at the top left. At the foot, on the photo: the title in white, two
 * lines of text and "Details" with an arrow in light blue. On hover the photo zooms in slowly, a blue tint washes over
 * it, the text lifts a little and a blue bar grows along the bottom. The whole card is one link to the service's page.
 */
export const ServiceCard = ({ item, detailsText }: Props) => (
  <Link href={item.url} className="group relative isolate flex aspect-square min-w-0 flex-col justify-between overflow-hidden rounded-sm bg-[var(--color-ink)] p-5 lg:p-[2.4rem]">
    <Image
      src={item.image}
      alt={item.imageAlt}
      fill
      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
      className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
    />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[var(--color-ink-deep-95)] via-[var(--color-ink-45)] to-[var(--color-ink-10)]" />
    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--color-brand-28)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

    <span className="flex items-start">
      <span className="grid size-11 place-items-center rounded-sm border border-[var(--color-white-30)] bg-[var(--color-white-14)] text-[var(--color-white)] backdrop-blur-md transition-colors duration-300 group-hover:border-[var(--color-brand)] group-hover:bg-[var(--color-brand)] lg:size-[4.8rem]">
        <Icon name={item.icon} className="size-6 lg:size-[2.2rem]" />
      </span>
    </span>

    <span className="block transition-transform duration-500 group-hover:-translate-y-1.5">
      <span className="block font-display text-[1.2rem] font-semibold leading-snug text-[var(--color-white)] lg:text-[1.7rem] lg:leading-[2.4rem]">{item.title}</span>
      <span className="mt-2 line-clamp-2 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</span>
      <span className="mt-4 inline-flex items-center gap-2 font-sans text-[0.88rem] font-semibold text-[var(--color-brand-light)] transition-colors group-hover:text-[var(--color-white)] lg:mt-[1.4rem] lg:gap-[0.8rem] lg:text-[1.15rem]">
        {detailsText}
        <Icon name="PiArrowRightBold" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.3rem]" />
      </span>
    </span>

    <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[var(--color-brand)] transition-transform duration-500 group-hover:scale-x-100 lg:h-[0.3rem]" />
  </Link>
);
