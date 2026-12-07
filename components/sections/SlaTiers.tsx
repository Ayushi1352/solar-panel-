import Link from "next/link";
import type { SlaTiersData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * Service-level tiers for plants, on navy. From 1024px up the heading on the left and four plant figures in a two by
 * two grid on the right. Then three tier cards in a row: navy-card with an ice outline (the featured tier is amber with
 * navy words and a "Recommended" chip), the name and text, the response time and the uptime promise as two large
 * figures, the features and a button. Phones and tablets: everything in one column, the figures two by two.
 */
export const SlaTiers = ({ data }: { data?: SlaTiersData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-[1fr_56rem] lg:items-end lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0" />
          <dl data-reveal className="grid grid-cols-2 gap-3 lg:gap-[1.6rem]">
            {data.kpis.map((kpi) => (
              <div key={kpi.id} className="flex min-w-0 flex-col-reverse justify-end rounded-sm border border-[var(--color-ink-line)] p-4 lg:border-[0.0625rem] lg:p-[2.4rem]">
                <dt className="mt-1 font-sans text-[0.8rem] text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.15rem]">{kpi.label}</dt>
                <dd className="font-display text-[1.6rem] font-bold leading-none text-[var(--color-brand)] lg:text-[2.6rem]">{kpi.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ul className="mt-10 grid gap-5 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {data.items.map((tier, index) => {
            const featured = tier.featured;
            return (
              <li
                key={tier.id}
                data-reveal
                data-reveal-delay={index * 120}
                className={`relative flex min-w-0 flex-col rounded-sm p-6 sm:p-8 lg:p-[3.2rem] ${
                  featured ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] text-[var(--color-chalk)] lg:border-[0.0625rem]"
                }`}
              >
                {featured && (
                  <span className="absolute right-5 top-5 rounded-sm bg-[var(--color-ink)] px-3 py-1 font-sans text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand)] lg:right-[3rem] lg:top-[3rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1rem]">
                    {data.featuredLabel}
                  </span>
                )}
                <h3 className="pr-24 font-display text-[1.35rem] font-semibold lg:pr-[12rem] lg:text-[1.9rem]">{tier.name}</h3>
                <p className={`mt-2 font-sans text-[0.92rem] leading-[1.7] lg:mt-[1rem] lg:text-[1.22rem] lg:leading-[2rem] ${featured ? "text-[var(--color-ink)]" : "text-[var(--color-chalk-70)]"}`}>{tier.text}</p>
                <dl className={`mt-5 grid grid-cols-2 border-y py-4 lg:mt-[2.8rem] lg:border-y-[0.0625rem] lg:py-[2.4rem] ${featured ? "border-[var(--color-brand-deep)]" : "border-[var(--color-ink-line)]"}`}>
                  {[
                    { label: data.responseLabel, value: tier.response },
                    { label: data.uptimeLabel, value: tier.uptime },
                  ].map((figure, figureIndex) => (
                    <div key={figure.label} className={`flex flex-col-reverse justify-end ${figureIndex ? `border-l pl-4 lg:pl-[2.4rem] ${featured ? "border-[var(--color-brand-deep)]" : "border-[var(--color-ink-line)]"}` : ""}`}>
                      <dt className={`mt-1 font-sans text-[0.75rem] lg:text-[1.05rem] ${featured ? "" : "text-[var(--color-chalk-70)]"}`}>{figure.label}</dt>
                      <dd className="font-display text-[1.5rem] font-bold leading-none lg:text-[2.6rem]">{figure.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-5 space-y-2.5 lg:mt-[2.8rem] lg:space-y-[1.2rem]">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 font-sans text-[0.9rem] leading-snug lg:gap-[1rem] lg:text-[1.22rem] lg:leading-[1.8rem]">
                      <Icon name="PiCheckCircleFill" className={`mt-px size-5 shrink-0 lg:size-[1.9rem] ${featured ? "text-[var(--color-ink)]" : "text-[var(--color-brand)]"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={data.buttonUrl}
                  className={`${featured ? "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] font-sans font-semibold text-[var(--color-chalk)] transition-transform hover:-translate-y-0.5" : index ? outlineButtonClass : buttonClass} ${buttonSize} mt-7 w-full rounded-full lg:mt-[3.6rem]`}
                >
                  {data.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
