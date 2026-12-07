import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * A service as a photo card: the photo on top (zooms in slowly on hover), then under a graphite rule the service's
 * number in monospace, the title, two lines of text and "Details →". No box around it, so a grid of them reads like a
 * catalogue page. The whole card is one link to the service's page.
 */
export const ServiceCard = ({ item, index, detailsText }: { item: ServiceItem; index: number; detailsText: string }) => (
  <Link href={item.url} className="group flex h-full min-w-0 flex-col">
    <span className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </span>
    <span className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-ink)] pt-3 font-sans text-[0.72rem] text-[var(--color-text-muted)] lg:mt-[2rem] lg:pt-[1.4rem] lg:text-[1rem]">
      <span>{String(index + 1).padStart(2, "0")}</span>
      <Icon name={item.icon} className="size-4 text-[var(--color-ink)] lg:size-[1.6rem]" />
    </span>
    <span className="mt-3 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.01em] text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[1.7rem] lg:leading-[2.4rem]">{item.title}</span>
    <span className="mt-2 line-clamp-2 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</span>
    <span className="mt-auto pt-4 font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] underline decoration-[var(--color-brand)] decoration-2 underline-offset-4 lg:pt-[2rem] lg:text-[1.15rem] lg:underline-offset-[0.5rem]">
      {detailsText} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
    </span>
  </Link>
);
