import Image from "next/image";
import Link from "next/link";
import type { BlogItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/**
 * A blog post as a card: the photo (zooms in slowly on hover) with the category on an amber chip, then the date and the
 * reading time, the title (turns amber deep on hover), two lines of the excerpt and the "Read more" link. The whole
 * card is one link to the post.
 */
export const BlogCard = ({ item, readMoreText }: { item: BlogItem; readMoreText: string }) => (
  <Link
    href={item.url}
    className="group flex h-full min-w-0 flex-col overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] transition-shadow duration-500 lg:border-[0.0625rem]"
  >
    <span className="relative block aspect-[16/10] overflow-hidden">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
        className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
      />
      <span className="absolute left-4 top-4 rounded-sm bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-ink)] lg:left-[2rem] lg:top-[2rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
        {item.category}
      </span>
    </span>
    <span className="flex flex-1 flex-col p-5 sm:p-6 lg:p-[2.8rem]">
      <span className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[0.8rem] font-medium text-[var(--color-text-muted)] lg:gap-x-[1.6rem] lg:text-[1.1rem]">
        <span className="flex items-center gap-1.5 lg:gap-[0.5rem]">
          <Icon name="PiCalendarBlank" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.4rem]" />
          {item.date}
        </span>
        <span className="flex items-center gap-1.5 lg:gap-[0.5rem]">
          <Icon name="PiClock" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.4rem]" />
          {item.readTime}
        </span>
      </span>
      <span className="mt-3 font-display text-[1.15rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand-deep)] lg:mt-[1.4rem] lg:text-[1.8rem] lg:leading-[2.5rem]">
        {item.title}
      </span>
      <span className="mt-2 line-clamp-2 font-sans text-[0.92rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.excerpt}</span>
      <span className="mt-auto flex items-center gap-2 pt-5 font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:gap-[0.7rem] lg:pt-[2.4rem] lg:text-[1.2rem]">
        {readMoreText}
        <Icon name="PiArrowRightBold" className="size-4 text-[var(--color-brand-deep)] transition-transform duration-300 group-hover:translate-x-1 lg:size-[1.3rem]" />
      </span>
    </span>
  </Link>
);
