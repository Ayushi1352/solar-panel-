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
 * The kinds of sites we serve, on the light grey band. The heading centred, then one navy block: along its top a row of
 * tabs (icon and name, split by thin lines; the chosen one blue with a white bar under it), and under them the chosen
 * industry in two halves from 1024px up; the photo stretches to exactly the height of the words. On the left the photo, with the industry's figure
 * on a blue tile at its foot. On the right, on navy: the industry's name in small blue capitals, the title in white,
 * the text, then the challenges and our answers in two columns (red crosses and green checks, each line on a thin
 * rule), and the blue button. Phones and tablets: the tabs scroll sideways, the photo sits above the words and the two
 * lists stack on phones.
 */
export const IndustriesSection = ({ data }: { data?: IndustriesData }) => {
  const [activeId, setActiveId] = useState(data?.items[0]?.id ?? "");
  if (!data) return null;
  const item = data.items.find((industry) => industry.id === activeId) ?? data.items[0];

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <div data-reveal className="mt-8 overflow-hidden rounded-sm bg-[var(--color-ink)] shadow-[0_2rem_5rem_var(--color-shadow)] lg:mt-[4rem]">
          <div role="tablist" aria-label={data.label} className="flex overflow-x-auto border-b border-[var(--color-ink-line)] lg:border-b-[0.0625rem]">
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
                  className={`relative flex flex-1 shrink-0 items-center justify-center gap-2 whitespace-nowrap border-r border-[var(--color-ink-line)] px-5 py-4 font-sans text-[0.9rem] font-semibold transition-colors last:border-r-0 lg:gap-[1rem] lg:border-r-[0.0625rem] lg:px-[2rem] lg:py-[2.2rem] lg:text-[1.25rem] ${
                    current ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "text-[var(--color-chalk-70)] hover:bg-[var(--color-ink-card)] hover:text-[var(--color-chalk)]"
                  }`}
                >
                  <Icon name={industry.icon} className="size-5 lg:size-[2.2rem]" />
                  {industry.label}
                  {current && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-white)] lg:h-[0.3rem]" />}
                </button>
              );
            })}
          </div>

          <div id="industry-panel" role="tabpanel" key={item.id} className="grid transition-opacity duration-500 starting:opacity-0 lg:grid-cols-2">
            <div className="relative min-h-[16rem] sm:min-h-[24rem] lg:min-h-0">
              <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              <div className="absolute bottom-0 left-0 bg-[var(--color-brand)] px-5 py-4 text-[var(--color-white)] lg:px-[3.2rem] lg:py-[2.4rem]">
                <p className="font-display text-[1.8rem] font-bold leading-none lg:text-[3.2rem]">{item.stat.value}</p>
                <p className="mt-1 font-sans text-[0.8rem] font-medium text-[rgba(255,255,255,0.85)] lg:mt-[0.8rem] lg:text-[1.15rem]">{item.stat.label}</p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:px-[4.8rem] lg:py-[4.8rem]">
              <p className="font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-light)] lg:text-[1.05rem]">{item.label}</p>
              <h3 className="mt-3 font-display text-[1.5rem] font-semibold leading-snug text-[var(--color-white)] lg:mt-[1.2rem] lg:text-[2.6rem] lg:leading-[1.25]">{item.title}</h3>
              <p className="mt-3 font-sans text-[0.95rem] leading-[1.75] text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:text-[1.25rem] lg:leading-[2.2rem]">{item.text}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:mt-[3.2rem] lg:gap-[3.2rem]">
                {[
                  { title: data.challengesTitle, list: item.challenges, icon: "PiXCircleFill", colour: "text-[var(--color-alert)]" },
                  { title: data.solutionsTitle, list: item.solutions, icon: "PiCheckCircleFill", colour: "text-[var(--color-leaf)]" },
                ].map((block) => (
                  <div key={block.title}>
                    <p className="font-display text-[0.95rem] font-semibold text-[var(--color-chalk)] lg:text-[1.35rem]">{block.title}</p>
                    <ul className="mt-2 lg:mt-[0.8rem]">
                      {block.list.map((entry) => (
                        <li key={entry} className="flex items-start gap-2.5 border-b border-[var(--color-ink-line)] py-2.5 font-sans text-[0.9rem] leading-snug text-[var(--color-chalk-70)] lg:gap-[1rem] lg:border-b-[0.0625rem] lg:py-[1.1rem] lg:text-[1.2rem] lg:leading-[1.8rem]">
                          <Icon name={block.icon} className={`mt-px size-5 shrink-0 lg:size-[1.8rem] ${block.colour}`} />
                          {entry}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-8 w-fit rounded-sm max-[400px]:w-full lg:mt-[3.6rem]`}>
                {data.buttonText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
