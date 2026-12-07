import Link from "next/link";
import type { LegalData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * A legal page (privacy policy, terms and conditions) on white. From 1024px up a sticky "On this page" list on the left
 * (each heading as a numbered link) and the text on the right: the "last updated" date on a blue chip, the
 * introduction, then every numbered section with its paragraphs and, for some, a short bullet list. A light blue-grey
 * box with a contact button closes the text. Phones and tablets: the list sits above the text.
 */
export const LegalContent = ({ data }: { data?: LegalData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[26rem_1fr] lg:gap-[6rem]`}>
        <nav aria-label={data.tocTitle} className="min-w-0 lg:sticky lg:top-[14rem] lg:self-start">
          <div className="rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-tint)] p-5 lg:p-[2.4rem]">
            <p className="font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.4rem]">{data.tocTitle}</p>
            <ol className="mt-3 space-y-2 lg:mt-[1.4rem] lg:space-y-[0.9rem]">
              {data.items.map((item, index) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="flex gap-2 font-sans text-[0.88rem] leading-snug text-[var(--color-text-soft)] transition-colors hover:text-[var(--color-brand-deep)] lg:gap-[0.8rem] lg:text-[1.1rem]">
                    <span className="font-semibold text-[var(--color-brand)]">{index + 1}.</span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="min-w-0 max-w-[64rem] lg:max-w-[92rem]">
          <p className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-brand-soft)] px-3 py-1.5 font-sans text-[0.8rem] font-medium text-[var(--color-brand-deep)] lg:gap-[0.6rem] lg:px-[1.2rem] lg:py-[0.6rem] lg:text-[1.05rem]">
            <Icon name="PiCalendarBlank" className="size-4 lg:size-[1.4rem]" />
            {data.updatedLabel} {data.updated}
          </p>
          <p className="mt-5 font-sans text-[1rem] leading-[1.8] text-[var(--color-text)] lg:mt-[2.4rem] lg:text-[1.3rem] lg:leading-[2.3rem]">{data.intro}</p>

          {data.items.map((item, index) => (
            <div key={item.id} id={item.id} className="mt-8 scroll-mt-28 border-t border-[var(--color-border)] pt-6 lg:mt-[3.2rem] lg:scroll-mt-[15rem] lg:pt-[3.2rem]">
              <h2 className="font-display text-[1.2rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]">
                <span className="text-[var(--color-brand)]">{index + 1}.</span> {item.title}
              </h2>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 font-sans text-[0.95rem] leading-[1.8] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.2rem] lg:leading-[2.1rem]">
                  {paragraph}
                </p>
              ))}
              {item.points && (
                <ul className="mt-3 space-y-2 lg:mt-[1.2rem] lg:space-y-[0.8rem]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:gap-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">
                      <Icon name="PiCheckCircleFill" className="mt-1 size-4 shrink-0 text-[var(--color-brand)] lg:mt-[0.3rem] lg:size-[1.5rem]" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="mt-10 flex flex-col gap-4 rounded-sm bg-[var(--color-bg-tint)] p-5 sm:flex-row sm:items-center sm:justify-between lg:mt-[4.8rem] lg:gap-[3rem] lg:p-[3.2rem]">
            <div className="min-w-0">
              <p className="font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]">{data.contact.title}</p>
              <p className="mt-1 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.15rem]">{data.contact.text}</p>
            </div>
            <Link href={data.contact.buttonUrl} className={`${buttonClass} ${buttonSize} shrink-0`}>
              {data.contact.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};
