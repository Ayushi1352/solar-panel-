import Image from "next/image";
import Link from "next/link";
import type { BlogDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { external } from "@/components/ui/links";

/** One part of the article: a heading, a paragraph, a pull quote or a checklist */
const Block = ({ block }: { block: BlogDetailData["blocks"][number] }) => {
  if (block.type === "heading") return <h2 className="mt-9 font-display text-[1.35rem] font-semibold text-[var(--color-ink)] lg:mt-[4rem] lg:text-[1.9rem]">{block.text}</h2>;
  if (block.type === "quote")
    return (
      <blockquote className="my-8 rounded-sm border-l-4 border-[var(--color-brand)] bg-[var(--color-brand-soft)] px-5 py-5 font-display text-[1.1rem] font-medium leading-[1.6] text-[var(--color-ink)] lg:my-[4rem] lg:border-l-[0.5rem] lg:px-[3.6rem] lg:py-[3.2rem] lg:text-[1.7rem] lg:leading-[1.45]">
        {block.text}
      </blockquote>
    );
  if (block.type === "list")
    return (
      <ul className="mt-5 space-y-3 lg:mt-[2.4rem] lg:space-y-[1.4rem]">
        {block.items?.map((item) => (
          <li key={item} className="flex items-start gap-3 font-sans text-[0.98rem] leading-[1.7] text-[var(--color-text)] lg:gap-[1.2rem] lg:text-[1.4rem] lg:leading-[2.3rem]">
            <Icon name="PiCheckCircleFill" className="mt-0.5 size-5 shrink-0 text-[var(--color-brand)] lg:mt-[0.2rem] lg:size-[2.2rem]" />
            {item}
          </li>
        ))}
      </ul>
    );
  return <p className="mt-4 font-sans text-[0.98rem] leading-[1.85] text-[var(--color-text-soft)] lg:mt-[2rem] lg:text-[1.4rem] lg:leading-[2.5rem]">{block.text}</p>;
};

/**
 * One blog post, on the light page. From 1024px up the article on the left and a sticky sidebar on the right.
 * The article: the meta line (category chip, date, reading time), the wide photo, the blocks (headings, paragraphs, an
 * amber pull quote, checklists), then a line with the tags and the round share links, and the author card.
 * The sidebar: a search field, the categories with their counts, three recent posts with thumbnails, and a navy help
 * card with an amber button. Phones and tablets: the article, then the sidebar.
 */
export const BlogDetail = ({ data }: { data?: BlogDetailData }) => {
  if (!data) return null;
  const side = data.sidebar;
  const sideCard = "rounded-sm bg-[var(--color-bg-card)] p-5 sm:p-6 lg:p-[3.2rem]";
  const sideTitle = "font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]";

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[1fr_48rem] lg:gap-[6rem]`}>
        <article className="min-w-0">
          <div data-reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:gap-x-[2rem] lg:text-[1.2rem]">
            <span className="rounded-sm bg-[var(--color-brand)] px-3 py-1 font-bold text-[var(--color-ink)] lg:px-[1.2rem] lg:py-[0.5rem]">{data.category}</span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiCalendarBlank" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.6rem]" />
              {data.date}
            </span>
            <span className="flex items-center gap-1.5 lg:gap-[0.6rem]">
              <Icon name="PiClock" className="size-4 text-[var(--color-brand-deep)] lg:size-[1.6rem]" />
              {data.readTime}
            </span>
          </div>
          <h2 data-reveal className="mt-4 font-display text-[length:clamp(1.5rem,6vw,2.1rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--color-ink)] lg:mt-[2rem] lg:text-[2.6rem] lg:leading-[1.25]">
            {data.title}
          </h2>
          <div data-reveal className="relative mt-6 aspect-[16/10] overflow-hidden rounded-sm lg:mt-[3.6rem] lg:aspect-[100/56]">
            <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="mt-4 lg:mt-[2rem]">
            {data.blocks.map((block) => (
              <Block key={block.id} block={block} />
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 border-y border-[var(--color-border-strong)] py-6 sm:flex-row sm:items-center sm:justify-between lg:mt-[4rem] lg:border-y-[0.0625rem] lg:py-[3rem]">
            <div className="flex flex-wrap items-center gap-2 lg:gap-[1rem]">
              <span className="font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:text-[1.25rem]">{data.tagsLabel}</span>
              {data.tags.map((tag) => (
                <span key={tag} className="rounded-sm border border-[var(--color-border-strong)] px-3 py-1 font-sans text-[0.8rem] text-[var(--color-text-soft)] lg:border-[0.0625rem] lg:px-[1.4rem] lg:py-[0.5rem] lg:text-[1.15rem]">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 lg:gap-[1rem]">
              <span className="font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:text-[1.25rem]">{data.shareLabel}</span>
              {data.shareLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  aria-label={link.label}
                  {...external(link.url)}
                  className="grid size-9 place-items-center rounded-sm bg-[var(--color-ink)] text-[var(--color-chalk)] transition-colors hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[4.2rem]"
                >
                  <Icon name={link.icon} className="size-4 lg:size-[1.7rem]" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex gap-4 rounded-sm bg-[var(--color-bg-card)] p-5 sm:items-center sm:p-6 lg:mt-[4rem] lg:gap-[2.4rem] lg:p-[3.2rem]">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-full lg:size-[4.8rem]">
              <Image src={data.authorImage} alt={data.authorImageAlt} fill sizes="(min-width: 1024px) 6vw, 64px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]">{data.author}</span>
              <span className="mt-0.5 block font-sans text-[0.88rem] text-[var(--color-brand-deep)] lg:mt-[0.4rem] lg:text-[1.2rem]">{data.authorRole}</span>
            </span>
          </div>
        </article>

        <aside className="min-w-0">
          <div className="space-y-5 lg:sticky lg:top-[12rem] lg:space-y-[2.4rem]">
            <form role="search" action="/blog" className={sideCard}>
              <label htmlFor="blog-search" className="sr-only">
                {side.searchLabel}
              </label>
              <div className="relative">
                <input
                  id="blog-search"
                  name="q"
                  type="search"
                  placeholder={side.searchPlaceholder}
                  className="block w-full rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-main)] py-3 pl-5 pr-12 font-sans text-[0.92rem] outline-none focus:border-[var(--color-brand)] lg:border-[0.0625rem] lg:py-[1.4rem] lg:pl-[2.2rem] lg:pr-[5.6rem] lg:text-[1.2rem]"
                />
                <button type="submit" aria-label={side.searchLabel} className="absolute right-1.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:right-[0.6rem] lg:size-[4.2rem]">
                  <Icon name="PiMagnifyingGlass" className="size-4 lg:size-[1.7rem]" />
                </button>
              </div>
            </form>

            <div className={sideCard}>
              <p className={sideTitle}>{side.categoriesTitle}</p>
              <ul className="mt-3 lg:mt-[1.6rem]">
                {side.categories.map((category) => (
                  <li key={category.id} className="border-b border-[var(--color-border)] last:border-b-0 lg:border-b-[0.0625rem]">
                    <Link href={category.url} className="group flex items-center justify-between gap-3 py-3 font-sans text-[0.92rem] text-[var(--color-text)] transition-colors hover:text-[var(--color-brand-deep)] lg:py-[1.6rem] lg:text-[1.25rem]">
                      <span className="flex items-center gap-2 lg:gap-[0.8rem]">
                        <Icon name="PiCaretRightBold" className="size-3 text-[var(--color-brand-deep)] transition-transform group-hover:translate-x-0.5 lg:size-[1.1rem]" />
                        {category.label}
                      </span>
                      <span className="rounded-sm bg-[var(--color-bg-tint)] px-2 py-0.5 text-[0.75rem] font-semibold lg:px-[0.9rem] lg:py-[0.2rem] lg:text-[1.05rem]">{category.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={sideCard}>
              <p className={sideTitle}>{side.recentTitle}</p>
              <ul className="mt-4 space-y-4 lg:mt-[2rem] lg:space-y-[2rem]">
                {side.recent.map((post) => (
                  <li key={post.id}>
                    <Link href={post.url} className="group flex items-center gap-3 lg:gap-[1.6rem]">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-sm lg:size-[4.8rem]">
                        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 1024px) 6vw, 64px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sans text-[0.75rem] text-[var(--color-text-muted)] lg:text-[1.05rem]">{post.date}</span>
                        <span className="mt-0.5 line-clamp-2 block font-display text-[0.92rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-brand-deep)] lg:mt-[0.4rem] lg:text-[1.35rem] lg:leading-[1.9rem]">
                          {post.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm bg-[var(--color-ink)] p-6 lg:p-[3.2rem]">
              <span className="grid size-12 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                <Icon name={side.cta.icon} className="size-6 lg:size-[2.6rem]" />
              </span>
              <p className="mt-4 font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:mt-[2rem] lg:text-[1.7rem]">{side.cta.title}</p>
              <p className="mt-2 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{side.cta.text}</p>
              <Link href={side.cta.buttonUrl} className={`${buttonClass} ${buttonSize} mt-5 w-full rounded-sm lg:mt-[2.4rem]`}>
                {side.cta.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};
