import type { LegalData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalData;
};

/**
 * A legal page (privacy policy, terms and conditions) on white, in one centred column: every numbered section with its paragraphs and, for some, a short bullet list.
 */
export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={`${container} mx-auto max-w-[64rem] lg:max-w-[92rem]`}>
        <article className="min-w-0">
          {data.items.map((item, index) => (
            <div key={item.id} id={item.id} className="mt-8 scroll-mt-28 border-t border-[var(--color-border)] pt-6 first:mt-0 first:border-t-0 first:pt-0 lg:mt-[3.2rem] lg:scroll-mt-[15rem] lg:pt-[3.2rem] lg:first:mt-0 lg:first:pt-0">
              <h2 className="font-display text-[1.2rem] font-semibold text-[var(--color-ink)] lg:text-[1.8rem]">
                <span className="text-[var(--color-brand)]">{index + 1}.</span> {item.title}
              </h2>
              {item.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.25rem] lg:leading-[2.2rem]">
                  {paragraph}
                </p>
              ))}
              {item.points && (
                <ul className="mt-3 space-y-2 lg:mt-[1.2rem] lg:space-y-[0.8rem]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:gap-[1rem] lg:text-[1.25rem] lg:leading-[2.2rem]">
                      <Icon name="PiCheckCircleFill" className="mt-1 size-4 shrink-0 text-[var(--color-brand)] lg:mt-[0.3rem] lg:size-[1.5rem]" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>
      </div>
    </section>
  );
};
