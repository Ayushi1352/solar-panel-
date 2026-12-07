"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { LossCalculatorData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { fill, formatNumber } from "@/components/ui/text";

/** One slider with its label and its value in an amber chip */
const Slider = ({ label, unit, min, max, step, value, onChange }: { label: string; unit: string; min: number; max: number; step: number; value: number; onChange: (value: number) => void }) => {
  const id = useId();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] lg:text-[1.25rem]">
          {label}
        </label>
        <output htmlFor={id} className="rounded-sm bg-[var(--color-brand-12)] px-3 py-1 font-display text-[0.9rem] font-semibold text-[var(--color-brand)] lg:px-[1.2rem] lg:py-[0.4rem] lg:text-[1.3rem]">
          {value} {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-2 w-full accent-[var(--color-brand)] lg:mt-[1.4rem] lg:h-[0.6rem]"
      />
      <div className="mt-1 flex justify-between font-sans text-[0.72rem] text-[var(--color-chalk-50)] lg:mt-[0.6rem] lg:text-[1rem]">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
};

/**
 * "How much are dirty panels costing you?" On navy. From 1024px up the heading and the controls on the left: the system
 * size and the power price as amber sliders, then the panels' condition as pills (light dust … heavy soiling, each with
 * its loss in percent). On the right a white result card: the money lost every year in large red figures, the units
 * lost, two bars comparing a clean year with this year, what cleaning brings back and the amber button.
 * Every number updates as the sliders move. Phones and tablets: the controls, then the card.
 */
export const LossCalculator = ({ data }: { data?: LossCalculatorData }) => {
  const [size, setSize] = useState(data?.size.value ?? 0);
  const [tariff, setTariff] = useState(data?.tariff.value ?? 0);
  const [conditionId, setConditionId] = useState(data?.conditions[1]?.id ?? data?.conditions[0]?.id ?? "");

  if (!data) return null;

  const condition = data.conditions.find((item) => item.id === conditionId) ?? data.conditions[0];
  const yearly = size * data.unitsPerKw * 365;
  const lostUnits = (yearly * condition.loss) / 100;
  const lostMoney = lostUnits * tariff;
  const r = data.results;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-[6rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" />
          <div data-reveal className="mt-8 space-y-7 rounded-sm border border-[var(--color-ink-line)] bg-[var(--color-ink-card)] p-5 sm:p-7 lg:mt-[4rem] lg:space-y-[3.6rem] lg:border-[0.0625rem] lg:p-[3.2rem]">
            <Slider {...data.size} label={data.size.label} value={size} onChange={setSize} />
            <Slider {...data.tariff} label={data.tariff.label} value={tariff} onChange={setTariff} />
            <fieldset>
              <legend className="font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] lg:text-[1.25rem]">{data.conditionLabel}</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:mt-[1.4rem] lg:gap-[1rem]">
                {data.conditions.map((item) => {
                  const current = item.id === condition.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={current}
                      onClick={() => setConditionId(item.id)}
                      className={`rounded-sm border px-3 py-2.5 text-left font-sans transition-colors lg:border-[0.0625rem] lg:px-[1.4rem] lg:py-[1.2rem] ${
                        current ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]" : "border-[var(--color-ink-line)] text-[var(--color-chalk-70)] hover:border-[var(--color-brand)]"
                      }`}
                    >
                      <span className="block text-[0.82rem] font-semibold lg:text-[1.15rem]">{item.label}</span>
                      <span className="block text-[0.75rem] lg:text-[1.05rem]">−{item.loss}%</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>
        </div>

        <div data-reveal aria-live="polite" className="min-w-0 rounded-sm bg-[var(--color-bg-card)] p-6 sm:p-8 lg:p-[3.2rem]">
          <p className="flex items-center gap-2 font-sans text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] lg:gap-[0.8rem] lg:text-[1.1rem]">
            <Icon name="PiWarningCircle" className="size-4 text-[var(--color-alert)] lg:size-[1.6rem]" />
            {r.title}
          </p>
          <p className="mt-4 break-words font-display text-[length:clamp(2.4rem,11vw,3.6rem)] font-bold leading-none tracking-[-0.04em] text-[var(--color-alert)] lg:mt-[2rem] lg:text-[3.6rem]">
            {data.currency}
            {formatNumber(lostMoney)}
          </p>
          <p className="mt-2 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.25rem]">{r.moneyLabel}</p>

          <div className="mt-6 flex items-baseline gap-2 rounded-sm bg-[var(--color-bg-tint)] px-4 py-3 lg:mt-[3rem] lg:gap-[0.8rem] lg:px-[2rem] lg:py-[1.6rem]">
            <span className="font-display text-[1.3rem] font-semibold text-[var(--color-ink)] lg:text-[1.9rem]">{formatNumber(lostUnits)}</span>
            <span className="font-sans text-[0.85rem] text-[var(--color-text-soft)] lg:text-[1.2rem]">
              {r.unitsUnit} · {r.unitsLabel}
            </span>
          </div>

          <div className="mt-6 space-y-4 lg:mt-[3.2rem] lg:space-y-[2rem]">
            {[
              { label: r.cleanLabel, value: yearly, width: 100, bar: "bg-[var(--color-leaf)]" },
              { label: r.dirtyLabel, value: yearly - lostUnits, width: 100 - condition.loss, bar: "bg-[var(--color-brand)]" },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between gap-3 font-sans text-[0.82rem] font-medium text-[var(--color-text-soft)] lg:text-[1.15rem]">
                  <span>{bar.label}</span>
                  <span className="font-semibold text-[var(--color-ink)]">
                    {formatNumber(bar.value)} {r.unitsUnit}
                  </span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-[var(--color-bg-tint)] lg:mt-[0.8rem] lg:h-[1.2rem]">
                  <div className={`h-full rounded-full transition-[width] duration-500 ${bar.bar}`} style={{ width: `${bar.width}%` }} />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-3 border-t border-[var(--color-border)] pt-5 font-sans text-[0.9rem] leading-snug text-[var(--color-text-soft)] lg:mt-[3.2rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[2.8rem] lg:text-[1.25rem] lg:leading-[2rem]">
            <Icon name="PiLeaf" className="mt-0.5 size-5 shrink-0 text-[var(--color-leaf)] lg:size-[2rem]" />
            <span>
              <strong className="font-semibold text-[var(--color-ink)]">{r.paybackLabel}</strong> {fill(r.paybackText, { percent: condition.loss })}
            </span>
          </p>
          <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 w-full rounded-sm lg:mt-[3.2rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
          <p className="mt-3 text-center font-sans text-[0.75rem] text-[var(--color-text-muted)] lg:mt-[1.4rem] lg:text-[1.05rem]">{data.note}</p>
        </div>
      </div>
    </section>
  );
};
