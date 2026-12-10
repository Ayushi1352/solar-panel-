import type { PromisesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: PromisesData;
};

/**
 * What we promise at every visit, on a navy band. From 1024px up the heading and its text on the left, and on the right
 * the promises as cards, two in a row: a blue icon tile, the title in white and a line of light text, on a slightly
 * lighter navy card with a thin line around it that turns blue on hover. Under the cards a short note with a shield
 * icon. Phones and tablets: the heading, then the cards (two in a row from 640px), then the note.
 */
export const Promises = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[40rem_1fr] lg:items-center lg:gap-[6rem]`}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />

        <div className="min-w-0">
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-[2rem]">
            {data.items.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={(index % 2) * 90}
                className="min-w-0 rounded-sm border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 transition-colors duration-300 hover:border-[var(--color-brand)] lg:border-[0.0625rem] lg:p-[3.2rem]"
              >
                <span className="grid size-11 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.2rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.4rem]" />
                </span>
                <h3 className="mt-4 font-display text-[1.05rem] font-semibold text-[var(--color-chalk)] lg:mt-[2.2rem] lg:text-[1.6rem]">{item.title}</h3>
                <p className="mt-2 font-sans text-[0.9rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.2rem] lg:leading-[2rem]">{item.text}</p>
              </li>
            ))}
          </ul>
          <p data-reveal className="mt-5 flex items-center gap-3 font-sans text-[0.88rem] text-[var(--color-brand-light)] lg:mt-[2.4rem] lg:gap-[1rem] lg:text-[1.2rem]">
            <Icon name="PiShieldCheck" className="size-5 shrink-0 lg:size-[2rem]" />
            {data.note}
          </p>
        </div>
      </div>
    </section>
  );
};
