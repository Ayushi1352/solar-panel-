import type { ProofingProductsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The proofing options, on the cool tint band. The heading on the left; the options as three cards in a row from 1024px up
 * (one column on phones, the third full width on tablets). Each card: an amber tag, a large navy icon on a pale amber
 * circle that sits half outside the card's top, the title, the text and the features as small outlined chips.
 */
export const ProofingProducts = ({ data }: { data?: ProofingProductsData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <ul className="mt-16 grid gap-x-5 gap-y-14 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-x-[2.8rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={index * 120}
              className={`relative min-w-0 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] px-6 pb-7 pt-14 lg:border-[0.0625rem] lg:px-[3.6rem] lg:pb-[4rem] lg:pt-[4rem] ${index === 2 ? "sm:col-span-2 lg:col-span-1" : ""}`}
            >
              <span className="absolute -top-10 left-6 grid size-20 place-items-center rounded-sm border-[6px] border-[var(--color-bg-tint)] bg-[var(--color-brand-soft)] text-[var(--color-ink)] lg:-top-[6rem] lg:left-[4rem] lg:size-[12rem] lg:border-[0.8rem]">
                <Icon name={item.icon} className="size-9 lg:size-[5rem]" />
              </span>
              <span className="absolute right-5 top-5 rounded-sm bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-ink)] lg:right-[3rem] lg:top-[3rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
                {item.tag}
              </span>
              <h3 className="font-display text-[1.25rem] font-semibold text-[var(--color-ink)] lg:text-[1.9rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1.2rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{item.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2 lg:mt-[2.8rem] lg:gap-[0.8rem]">
                {item.features.map((feature) => (
                  <li key={feature} className="rounded-sm border border-[var(--color-border-strong)] px-3 py-1 font-sans text-[0.78rem] font-medium text-[var(--color-ink)] lg:border-[0.0625rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.1rem]">
                    {feature}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
