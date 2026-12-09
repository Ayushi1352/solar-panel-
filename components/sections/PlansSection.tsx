"use client";

import Link from "next/link";
import { useState } from "react";
import type { PlansData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, darkButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { formatNumber } from "@/components/ui/text";

/**
 * The AMC plans, on the light grey band, kept compact. The heading on the left and, from 1024px up, the switch between
 * monthly and yearly prices on the right of it (the yearly side carries a green "Save" chip). Three plan cards side by
 * side from 1024px up, all the same height: white cards with a navy icon tile, the name, the number of visits on a pale
 * blue chip, the price with its period between thin lines, the short checklist and a navy button at the foot.
 * The popular plan is navy with light words, a blue ribbon on top and a blue button. Tablets and phones show the
 * switch under the heading and the cards one under the other.
 */
export const PlansSection = ({ data, tone = "tint" }: { data?: PlansData; tone?: "tint" | "white" }) => {
  const [yearly, setYearly] = useState(false);
  if (!data) return null;

  return (
    <section className={`${tone === "white" ? "bg-[var(--color-bg-main)]" : "bg-[var(--color-bg-tint)]"} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />

          <div data-reveal className="flex shrink-0">
            <div role="group" aria-label={`${data.monthlyLabel} / ${data.yearlyLabel}`} className="inline-flex border border-[var(--color-border)] bg-[var(--color-bg-card)] p-1 lg:p-[0.5rem]">
              {[
                { value: false, label: data.monthlyLabel },
                { value: true, label: data.yearlyLabel },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={yearly === option.value}
                  onClick={() => setYearly(option.value)}
                  className={`flex items-center gap-2 rounded-sm px-5 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:gap-[0.8rem] lg:px-[2.8rem] lg:py-[1.2rem] lg:text-[1.2rem] ${
                    yearly === option.value ? "bg-[var(--color-ink)] text-[var(--color-chalk)]" : "text-[var(--color-text-soft)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {option.label}
                  {option.value && (
                    <span className="rounded-sm bg-[var(--color-leaf)] px-2 py-0.5 text-[0.7rem] font-bold text-[var(--color-white)] lg:px-[0.8rem] lg:py-[0.2rem] lg:text-[0.95rem]">{data.saveLabel}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="mx-auto mt-8 grid max-w-[36rem] gap-6 lg:mt-[3.2rem] lg:max-w-none lg:grid-cols-3 lg:gap-[2rem]">
          {data.plans.map((plan, index) => {
            const dark = plan.popular;
            return (
              <li
                key={plan.id}
                data-reveal
                data-reveal-delay={index * 120}
                className={`relative flex min-w-0 flex-col rounded-sm p-5 sm:p-6 lg:p-[2.6rem] ${
                  dark
                    ? "bg-[var(--color-ink)] text-[var(--color-chalk)]"
                    : "border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:border-[0.0625rem]"
                }`}
              >
                {dark && (
                  <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm bg-[var(--color-brand)] px-4 py-1.5 font-sans text-[0.75rem] font-bold uppercase tracking-[0.14em] text-[var(--color-white)] lg:px-[1.8rem] lg:py-[0.7rem] lg:text-[1.05rem]">
                    {data.popularLabel}
                  </span>
                )}
                <div className="flex items-center gap-4 lg:gap-[1.6rem]">
                  <span className={`grid size-12 shrink-0 place-items-center rounded-sm lg:size-[4.8rem] ${dark ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-ink)] text-[var(--color-brand)]"}`}>
                    <Icon name={plan.icon} className="size-6 lg:size-[2.6rem]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className={`font-display text-[1.35rem] font-semibold lg:text-[1.9rem] ${dark ? "text-[var(--color-chalk)]" : "text-[var(--color-ink)]"}`}>{plan.name}</h3>
                    <span className={`mt-1 inline-block rounded-sm px-2.5 py-0.5 font-sans text-[0.75rem] font-semibold lg:mt-[0.4rem] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.05rem] ${dark ? "bg-[var(--color-brand-12)] text-[var(--color-brand)]" : "bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)]"}`}>
                      {plan.visits}
                    </span>
                  </div>
                </div>
                <p className={`mt-4 flex flex-wrap items-baseline gap-x-1.5 border-y py-3 lg:mt-[1.8rem] lg:gap-x-[0.6rem] lg:border-y-[0.0625rem] lg:py-[1.4rem] ${dark ? "border-[var(--color-ink-line)]" : "border-[var(--color-border)]"}`}>
                  <span className={`font-display text-[2rem] font-bold leading-none tracking-[-0.03em] lg:text-[2.8rem] ${dark ? "text-[var(--color-brand)]" : "text-[var(--color-ink)]"}`}>
                    {data.currency}
                    {formatNumber(yearly ? plan.yearlyPrice : plan.monthlyPrice)}
                  </span>
                  <span className={`font-sans text-[0.9rem] lg:text-[1.25rem] ${dark ? "text-[var(--color-chalk-70)]" : "text-[var(--color-text-muted)]"}`}>{yearly ? data.yearlyPeriod : data.monthlyPeriod}</span>
                </p>
                <ul className="mt-4 space-y-2.5 lg:mb-[2.4rem] lg:mt-[2rem] lg:space-y-[1.1rem]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 font-sans text-[0.88rem] leading-snug lg:gap-[1rem] lg:text-[1.15rem] lg:leading-[1.7rem]">
                      <Icon name="PiCheckCircleFill" className={`mt-px size-[1.1rem] shrink-0 lg:size-[1.7rem] ${dark ? "text-[var(--color-brand)]" : "text-[var(--color-leaf)]"}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={plan.buttonUrl} className={`${dark ? buttonClass : darkButtonClass} ${buttonSize} mt-6 w-full rounded-sm lg:mt-auto lg:pt-0`}>
                  {plan.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
              </li>
            );
          })}
        </ul>
        <p data-reveal className="mt-5 text-center font-sans text-[0.82rem] text-[var(--color-text-muted)] lg:mt-[2rem] lg:text-[1.1rem]">
          {data.note}
        </p>
      </div>
    </section>
  );
};
