import Image from "next/image";
import Link from "next/link";
import type { BlogGridData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: BlogGridData;
};

/**
 * The blog page. The first post as a large featured card: from 1024px up its photo on the left (exactly as tall as the
 * words) and on the right, on navy, the "Featured" chip, the category and date, the title, the excerpt and a blue
 * "Read more" link; the photo stacks over the words on phones and tablets. Then the other posts as cards (three in a
 * row, two on tablets, one on phones) and the page numbers under them (the first page is current; the arrows and
 * numbers are links).
 */
export const BlogGrid = ({ data }: Props) => {
  if (!data) return null;
  const [featured, ...rest] = data.items;
  const pages = Array.from({ length: data.pagination.pages }, (_, index) => index + 1);

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        {featured && (
          <Link data-reveal href={featured.url} className="group grid overflow-hidden rounded-sm bg-[var(--color-ink)] lg:grid-cols-[1.15fr_1fr]">
            <span className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Image src={featured.image} alt={featured.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </span>
            <span className="flex flex-col justify-center p-6 sm:p-8 lg:p-[3.2rem]">
              <span className="flex flex-wrap items-center gap-2 lg:gap-[1rem]">
                <span className="rounded-sm bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1rem]">{data.featuredLabel}</span>
                <span className="font-sans text-[0.82rem] text-[var(--color-chalk-70)] lg:text-[1.15rem]">
                  {featured.category} · {featured.date} · {featured.readTime}
                </span>
              </span>
              <span className="mt-4 font-display text-[1.5rem] font-semibold leading-snug text-[var(--color-chalk)] transition-colors group-hover:text-[var(--color-brand)] lg:mt-[2.4rem] lg:text-[2.6rem] lg:leading-[1.25]">
                {featured.title}
              </span>
              <span className="mt-3 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-chalk-70)] lg:mt-[2rem] lg:text-[1.35rem] lg:leading-[2.3rem]">{featured.excerpt}</span>
              <span className="mt-6 flex items-center gap-2 font-sans text-[0.92rem] font-semibold text-[var(--color-brand)] lg:mt-[3.6rem] lg:gap-[0.8rem] lg:text-[1.25rem]">
                {data.readMoreText}
                <Icon name="PiArrowRightBold" className="size-4 transition-transform group-hover:translate-x-1 lg:size-[1.4rem]" />
              </span>
            </span>
          </Link>
        )}

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.8rem]">
          {rest.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 100} className="min-w-0">
              <BlogCard item={item} readMoreText={data.readMoreText} />
            </li>
          ))}
        </ul>

        <nav aria-label={data.pagination.label} className="mt-10 flex justify-center lg:mt-[4rem]">
          <ul className="flex items-center gap-2 lg:gap-[1rem]">
            <li>
              <Link href="/blog" aria-label={data.pagination.previousLabel} className="grid size-11 place-items-center rounded-sm border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-brand)] lg:size-[4.8rem] lg:border-[0.0625rem]">
                <Icon name="PiArrowLeftBold" className="size-4 lg:size-[1.6rem]" />
              </Link>
            </li>
            {pages.map((page) => (
              <li key={page}>
                <Link
                  href="/blog"
                  aria-label={fill(data.pagination.pageLabel, { page })}
                  aria-current={page === 1 ? "page" : undefined}
                  className={`grid size-11 place-items-center rounded-sm font-sans text-[0.95rem] font-semibold transition-colors lg:size-[4.8rem] lg:text-[1.3rem] ${
                    page === 1 ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "border border-[var(--color-border-strong)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-chalk)] lg:border-[0.0625rem]"
                  }`}
                >
                  {page}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" aria-label={data.pagination.nextLabel} className="grid size-11 place-items-center rounded-sm border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-brand)] lg:size-[4.8rem] lg:border-[0.0625rem]">
                <Icon name="PiArrowRightBold" className="size-4 lg:size-[1.6rem]" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};
