"use client";

import { useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: FaqData;
  tone?: "main" | "tint";
};

/**
 * Questions and answers: the heading centred, then the questions in a narrow centred column (so the plus sits close to each question):
 * white rows that open one at a time; the open one gets a navy border, its plus turns into a cross on a blue circle and
 * the answer slides open. The FAQ page passes categories: a row of pills over the questions that shows one topic at a
 * time.
 */
export const Faq = ({ data, tone = "main" }: Props) => {
  const [category, setCategory] = useState(data?.categories?.[0]?.id ?? "");
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id ?? null);
  if (!data) return null;

  const items = data.categories ? data.items.filter((item) => item.category === category) : data.items;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div className="mx-auto mt-8 max-w-[46rem] lg:mt-[4rem] lg:max-w-[72rem]">
          {data.categories && (
            <div role="group" aria-label={data.label} className="-mx-4 mb-6 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mb-[3.2rem] lg:gap-[1.2rem]">
              {data.categories.map((option) => {
                const current = option.id === category;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={current}
                    onClick={() => {
                      setCategory(option.id);
                      setOpenId(data.items.find((item) => item.category === option.id)?.id ?? null);
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-sm border px-5 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.2rem] lg:text-[1.2rem] ${
                      current
                        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]"
                        : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
          <ul className="space-y-2.5 lg:space-y-[1rem]">
            {items.map((item, index) => {
              const open = openId === item.id;
              const answerId = `faq-${item.id}`;
              return (
                <li
                  key={item.id}
                  data-reveal
                  data-reveal-delay={index * 60}
                  className={`rounded-sm border bg-[var(--color-bg-card)] transition-[border-color,box-shadow] duration-300 lg:border-[0.0625rem] ${
                    open ? "border-[var(--color-ink)]" : "border-[var(--color-border)]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={answerId}
                      onClick={() => setOpenId(open ? null : item.id)}
                      className="flex w-full items-center gap-3 px-4 py-3.5 text-left lg:gap-[1.6rem] lg:px-[2.4rem] lg:py-[1.6rem]"
                    >
                      <span className="hidden font-display text-[0.95rem] font-semibold text-[var(--color-brand-deep)] sm:block lg:text-[1.3rem]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1 font-display text-[0.98rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.4rem] lg:leading-[2rem]">{item.question}</span>
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[3.4rem] ${
                          open ? "rotate-45 bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                        }`}
                      >
                        <Icon name="PiPlusBold" className="size-3.5 lg:size-[1.3rem]" />
                      </span>
                    </button>
                  </h3>
                  <div id={answerId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-text-soft)] sm:pl-[3rem] lg:px-[2.4rem] lg:pb-[2rem] lg:pl-[5.4rem] lg:text-[1.2rem] lg:leading-[2rem]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};
