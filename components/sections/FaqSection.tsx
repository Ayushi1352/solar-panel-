"use client";

import Link from "next/link";
import { useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * Questions and answers on the light page. From 1024px up the heading on the left with the navy help card under it
 * (amber icon, title, text, amber button; a faint panel grid in its corner); on the right the questions as white rows
 * that open one at a time: the open one gets a navy border, its plus turns into a cross on an amber circle and the
 * answer slides open. The FAQ page passes categories: a row of pills over the questions that shows one topic at a time.
 * Phones and tablets: the heading, the help card, then the questions.
 */
export const FaqSection = ({ data, tone = "main" }: { data?: FaqData; tone?: "main" | "tint" }) => {
  const [category, setCategory] = useState(data?.categories?.[0]?.id ?? "");
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id ?? null);
  if (!data) return null;

  const items = data.categories ? data.items.filter((item) => item.category === category) : data.items;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[50rem_1fr] lg:gap-[6rem]`}>
        <div className="flex min-w-0 flex-col">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div
            data-reveal
            className="relative mt-8 overflow-hidden rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:mt-[4rem] lg:p-[3.2rem]"
          >
            <span className="relative grid size-12 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
              <Icon name={data.help.icon} className="size-6 lg:size-[2.8rem]" />
            </span>
            <p className="relative mt-5 font-display text-[1.3rem] font-semibold text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.9rem]">{data.help.title}</p>
            <p className="relative mt-2 font-sans text-[0.93rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1rem] lg:text-[1.25rem] lg:leading-[2.1rem]">{data.help.text}</p>
            <Link href={data.help.buttonUrl} className={`${buttonClass} ${buttonSize} relative mt-6 rounded-sm max-[400px]:w-full lg:mt-[3rem]`}>
              {data.help.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          {data.categories && (
            <div role="group" aria-label={data.label} className="-mx-4 mb-6 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mb-[3.2rem] lg:gap-[1.2rem]">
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
          <ul className="space-y-3 lg:space-y-[1.6rem]">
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
                      className="flex w-full items-center gap-4 px-5 py-4 text-left lg:gap-[2rem] lg:px-[3.2rem] lg:py-[2.6rem]"
                    >
                      <span className="hidden font-display text-[1rem] font-semibold text-[var(--color-brand-deep)] sm:block lg:text-[1.5rem]">{String(index + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1 font-display text-[1rem] font-semibold leading-snug text-[var(--color-ink)] sm:text-[1.08rem] lg:text-[1.7rem] lg:leading-[2.4rem]">{item.question}</span>
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 lg:size-[4.4rem] ${
                          open ? "rotate-45 bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                        }`}
                      >
                        <Icon name="PiPlusBold" className="size-4 lg:size-[1.6rem]" />
                      </span>
                    </button>
                  </h3>
                  <div id={answerId} className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 font-sans text-[0.93rem] leading-[1.75] text-[var(--color-text-soft)] sm:pl-[3.4rem] lg:px-[3.2rem] lg:pb-[3rem] lg:pl-[6.6rem] lg:text-[1.3rem] lg:leading-[2.2rem]">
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
