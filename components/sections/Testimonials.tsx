"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: TestimonialsData;
  tone?: "white" | "tint";
};

/**
 * Reviews. From 1024px up the heading on the left and, on the right of it, the average rating (large figure, stars and
 * the line under them) beside square previous / next buttons. Under them three review cards side by side: white cards
 * with the stars and a large blue quote mark on top, the words, then the client's photo, name and role after a thin
 * line, and the service on a small chip. The buttons move the row of reviews by one. On hover a card gets a blue line
 * along its top. Phones and tablets show one card (the first of the row) with the same buttons.
 */
export const Testimonials = ({ data, tone = "white" }: Props) => {
  const [start, setStart] = useState(0);
  if (!data) return null;

  const count = data.items.length;
  const go = (step: number) => setStart((current) => (current + step + count) % count);
  const shown = Array.from({ length: Math.min(3, count) }, (_, offset) => data.items[(start + offset) % count]);

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          <div data-reveal className="flex shrink-0 items-center gap-5 lg:gap-[2.4rem]">
            <div className="flex items-center gap-3 lg:gap-[1.2rem]">
              <p className="font-display text-[2.2rem] font-bold leading-none text-[var(--color-ink)] lg:text-[3.6rem]">{data.rating.toFixed(1)}</p>
              <div>
                <Stars count={data.rating} />
                <p className="mt-1 max-w-[11rem] font-sans text-[0.75rem] leading-snug text-[var(--color-text-soft)] lg:mt-[0.4rem] lg:max-w-[18rem] lg:text-[1rem]">{data.ratingText}</p>
              </div>
            </div>
            <div className="flex gap-2 lg:gap-[0.8rem]">
              {[
                { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
                { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
              ].map((control) => (
                <button
                  key={control.icon}
                  type="button"
                  onClick={() => go(control.step)}
                  aria-label={control.label}
                  className="grid size-11 place-items-center border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[4.4rem]"
                >
                  <Icon name={control.icon} className="size-4 lg:size-[1.6rem]" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul aria-live="polite" className="mt-8 grid gap-5 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2rem]">
          {shown.map((item, offset) => (
            <li
              key={`${item.id}-${start}`}
              className={`group relative flex min-w-0 flex-col border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 transition-opacity duration-500 starting:opacity-0 sm:p-6 lg:p-[2.8rem] ${offset ? "max-lg:hidden" : ""}`}
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--color-brand)] transition-transform duration-300 group-hover:scale-x-100" />
              <div className="flex items-start justify-between gap-3">
                <Stars count={item.stars} />
                <Icon name="PiQuotesFill" className="size-8 text-[var(--color-brand)] lg:size-[3.6rem]" />
              </div>
              <blockquote className="mt-3 flex-1 font-sans text-[0.93rem] leading-[1.75] text-[var(--color-text)] lg:mt-[1.6rem] lg:text-[1.2rem] lg:leading-[2.05rem]">“{item.text}”</blockquote>
              <div className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[2.4rem] lg:gap-[1.2rem] lg:pt-[2rem]">
                <span className="relative size-11 shrink-0 overflow-hidden rounded-full lg:size-[5.2rem]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 4vw, 44px" className="object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.4rem]">{item.name}</span>
                  <span className="block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[1.05rem]">{item.role}</span>
                </span>
              </div>
              <span className="mt-3 w-fit bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-medium text-[var(--color-brand-deep)] lg:mt-[1.4rem] lg:px-[1rem] lg:py-[0.4rem] lg:text-[0.98rem]">
                {item.service}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
