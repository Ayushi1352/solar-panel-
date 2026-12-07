"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { IndustriesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The kinds of sites we serve, on the light page. The heading centred, then a row of tabs (icon and name; the chosen one
 * navy) and the chosen industry as one large card: from 1024px up its photo on the left with a big amber figure card
 * over its foot, and on the right the title, the text, the challenges (red crosses) and our answers (green checks) in
 * two columns, and the amber button. Phones and tablets: the tabs scroll sideways, the photo sits above the words and
 * the two lists stack.
 */
export const IndustriesSection = ({ data }: { data?: IndustriesData }) => {
  const [activeId, setActiveId] = useState(data?.items[0]?.id ?? "");
  if (!data) return null;
  const item = data.items.find((industry) => industry.id === activeId) ?? data.items[0];

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div role="tablist" aria-label={data.label} data-reveal className="-mx-4 mt-8 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mt-[4rem] lg:gap-[1.2rem]">
          {data.items.map((industry) => {
            const current = industry.id === item.id;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={current}
                aria-controls="industry-panel"
                onClick={() => setActiveId(industry.id)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border px-5 py-3 font-sans text-[0.9rem] font-semibold transition-colors lg:gap-[0.8rem] lg:border-[0.0625rem] lg:px-[2.6rem] lg:py-[1.4rem] lg:text-[1.25rem] ${
                  current ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]" : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                }`}
              >
                <Icon name={industry.icon} className={`size-5 lg:size-[2rem] ${current ? "text-[var(--color-brand)]" : ""}`} />
                {industry.label}
              </button>
            );
          })}
        </div>

        <div
          id="industry-panel"
          role="tabpanel"
          key={item.id}
          className="mt-8 grid gap-0 overflow-hidden rounded-sm bg-[var(--color-bg-card)] transition-opacity duration-500 starting:opacity-0 lg:mt-[4rem] lg:grid-cols-[56rem_1fr]"
        >
          <div className="relative min-h-[16rem] sm:min-h-[22rem] lg:min-h-[64rem]">
            <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
            <div className="absolute bottom-4 left-4 rounded-sm bg-[var(--color-brand)] px-5 py-4 text-[var(--color-ink)] lg:bottom-[3rem] lg:left-[3rem] lg:px-[3rem] lg:py-[2.4rem]">
              <p className="font-display text-[1.8rem] font-bold leading-none lg:text-[3rem]">{item.stat.value}</p>
              <p className="mt-1 font-sans text-[0.8rem] font-semibold lg:mt-[0.6rem] lg:text-[1.15rem]">{item.stat.label}</p>
            </div>
          </div>
          <div className="min-w-0 p-6 sm:p-8 lg:p-[3.2rem]">
            <h3 className="font-display text-[1.5rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[2.6rem] lg:leading-[1.25]">{item.title}</h3>
            <p className="mt-3 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-text-soft)] lg:mt-[1.6rem] lg:text-[1.35rem] lg:leading-[2.3rem]">{item.text}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-[4rem] lg:gap-[4rem]">
              {[
                { title: data.challengesTitle, list: item.challenges, icon: "PiXCircleFill", colour: "text-[var(--color-alert)]" },
                { title: data.solutionsTitle, list: item.solutions, icon: "PiCheckCircleFill", colour: "text-[var(--color-leaf)]" },
              ].map((block) => (
                <div key={block.title}>
                  <p className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] lg:text-[1.05rem]">{block.title}</p>
                  <ul className="mt-3 space-y-2.5 lg:mt-[1.6rem] lg:space-y-[1.2rem]">
                    {block.list.map((entry) => (
                      <li key={entry} className="flex items-start gap-2.5 font-sans text-[0.9rem] leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.22rem] lg:leading-[1.85rem]">
                        <Icon name={block.icon} className={`mt-px size-5 shrink-0 lg:size-[1.9rem] ${block.colour}`} />
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 rounded-sm max-[400px]:w-full lg:mt-[4rem]`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
