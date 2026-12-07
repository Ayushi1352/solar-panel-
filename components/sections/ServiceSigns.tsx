import type { ServiceDetailItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * "Signs you need this service" on navy. From 1024px up the heading on the left, sticky while the list scrolls past;
 * on the right the signs as numbered rows: a red-tinted warning icon, a small "Sign 01" tag, the title and the text,
 * split by thin lines. Phones and tablets: the heading, then the rows.
 */
export const ServiceSigns = ({ data, tag }: { data?: ServiceDetailItem["signs"]; tag: string }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:gap-[6rem]`}>
        <div className="min-w-0 lg:sticky lg:top-[12rem] lg:self-start">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
        </div>
        <ol className="min-w-0">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal className="flex gap-4 border-b border-[var(--color-ink-line)] py-6 first:pt-0 last:border-b-0 last:pb-0 lg:gap-[2.4rem] lg:border-b-[0.0625rem] lg:py-[3.6rem]">
              <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-alert-12)] text-[var(--color-alert)] lg:size-[4.8rem]">
                <Icon name="PiWarningFill" className="size-6 lg:size-[2.6rem]" />
              </span>
              <div className="min-w-0">
                <p className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[var(--color-brand)] lg:text-[1.05rem]">
                  {tag} {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-display text-[1.15rem] font-semibold text-[var(--color-chalk)] lg:mt-[0.6rem] lg:text-[1.7rem]">{item.title}</h3>
                <p className="mt-2 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.28rem] lg:leading-[2.15rem]">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
