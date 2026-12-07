"use client";

import { useId, useState } from "react";
import type { ErrorCodesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { levelStyles } from "@/components/ui/levels";

/**
 * An inverter error-code lookup, on the cool tint band. From 1024px up the heading and a large search field on the left
 * (sticky while the list scrolls); on the right the codes as white cards: the code in a monospace chip coloured by
 * severity, the title, then "What it means" and "What to do" side by side. Typing filters the cards by code or words;
 * with no match a dashed empty card says so. Phones and tablets: the heading, the field, then the cards.
 */
export const ErrorCodes = ({ data }: { data?: ErrorCodesData }) => {
  const [query, setQuery] = useState("");
  const id = useId();
  if (!data) return null;

  const term = query.trim().toLowerCase();
  const shown = term ? data.items.filter((item) => `${item.code} ${item.title} ${item.meaning}`.toLowerCase().includes(term)) : data.items;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[50rem_1fr] lg:gap-[6rem]`}>
        <div className="min-w-0 lg:sticky lg:top-[12rem] lg:self-start">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div data-reveal className="mt-7 lg:mt-[4rem]">
            <label htmlFor={id} className="font-sans text-[0.88rem] font-semibold text-[var(--color-ink)] lg:text-[1.2rem]">
              {data.searchLabel}
            </label>
            <div className="relative mt-2 lg:mt-[1rem]">
              <Icon name="PiMagnifyingGlass" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[var(--color-text-muted)] lg:left-[2rem] lg:size-[2rem]" />
              <input
                id={id}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={data.searchPlaceholder}
                className="block w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] py-3.5 pl-12 pr-5 font-sans text-[0.95rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] lg:border-[0.0625rem] lg:py-[1.8rem] lg:pl-[5.2rem] lg:pr-[2.4rem] lg:text-[1.3rem]"
              />
            </div>
          </div>
        </div>

        <ul aria-live="polite" className="min-w-0 space-y-3 lg:space-y-[1.6rem]">
          {shown.map((item) => {
            const colour = levelStyles(item.level);
            return (
              <li key={item.id} className="rounded-sm bg-[var(--color-bg-card)] p-5 lg:p-[3rem]">
                <div className="flex flex-wrap items-center gap-3 lg:gap-[1.4rem]">
                  <span className={`rounded-sm px-2.5 py-1 font-sans text-[0.85rem] font-bold lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.3rem] ${colour.chip}`}>
                    <span className="sr-only">{data.codeLabel} </span>
                    {item.code}
                  </span>
                  <h3 className="min-w-0 font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.7rem]">{item.title}</h3>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-[2rem] lg:gap-[2.4rem]">
                  <div>
                    <dt className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1rem]">{data.meaningLabel}</dt>
                    <dd className="mt-1 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{item.meaning}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1rem]">{data.actionLabel}</dt>
                    <dd className="mt-1 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-ink)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{item.action}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
          {!shown.length && (
            <li className="rounded-sm border-2 border-dashed border-[var(--color-border-strong)] p-8 text-center font-sans text-[0.95rem] text-[var(--color-text-muted)] lg:border-[0.15rem] lg:p-[3.2rem] lg:text-[1.3rem]">
              {data.emptyText}
            </li>
          )}
        </ul>
      </div>
    </section>
  );
};
