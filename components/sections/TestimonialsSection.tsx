"use client";

import Image from "next/image";
import { useState } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { container, sectionSpace } from "@/components/ui/layout";
import { fill } from "@/components/ui/text";

/**
 * Reviews on white. From 1024px up the heading on the left with a navy rating card under it (the average in large amber
 * figures, the stars and the line under them); on the right one large review at a time in a light card: a big amber
 * quote mark, the service it was for on a chip, the words in the display face, then the client's photo, name and role
 * beside the stars. Round previous / next buttons and a line of dots (one per review, the current one a long amber
 * bar) sit under the card. Phones and tablets: the heading, the rating card, then the review and its controls.
 */
export const TestimonialsSection = ({ data, tone = "white" }: { data?: TestimonialsData; tone?: "white" | "tint" }) => {
  const [index, setIndex] = useState(0);
  if (!data) return null;

  const count = data.items.length;
  const item = data.items[index];
  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-card)]"} ${sectionSpace}`}>
      <div className={`${container} grid gap-10 lg:grid-cols-[46rem_1fr] lg:gap-[6rem]`}>
        <div className="flex min-w-0 flex-col">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <div data-reveal className="mt-8 flex items-center gap-5 rounded-sm bg-[var(--color-ink)] p-5 sm:p-6 lg:mt-auto lg:gap-[2.4rem] lg:p-[3.2rem]">
            <p className="font-display text-[3rem] font-bold leading-none tracking-[-0.04em] text-[var(--color-brand)] lg:text-[3.6rem]">
              {data.rating.toFixed(1)}
              <span className="font-sans text-[1rem] font-medium text-[var(--color-chalk-50)] lg:text-[1.6rem]">{data.ratingOutOf}</span>
            </p>
            <div className="min-w-0 border-l border-[var(--color-ink-line)] pl-5 lg:border-l-[0.0625rem] lg:pl-[2.4rem]">
              <Stars count={data.rating} className="size-4 lg:size-[1.8rem]" />
              <p className="mt-1.5 font-sans text-[0.85rem] leading-snug text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.2rem] lg:leading-[1.8rem]">{data.ratingText}</p>
            </div>
          </div>
        </div>

        <div data-reveal className="min-w-0">
          <figure
            key={item.id}
            aria-live="polite"
            className="relative rounded-sm bg-[var(--color-bg-tint)] p-6 transition-opacity duration-500 starting:opacity-0 sm:p-8 lg:p-[3.2rem]"
          >
            <Icon name="PiQuotesFill" className="absolute right-6 top-6 size-14 text-[var(--color-brand)] opacity-90 lg:right-[5rem] lg:top-[5rem] lg:size-[4.8rem]" />
            <span className="inline-block rounded-sm bg-[var(--color-brand-soft)] px-3 py-1 font-sans text-[0.75rem] font-semibold text-[var(--color-brand-deep)] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.1rem]">
              {item.service}
            </span>
            <blockquote className="mt-5 pr-0 font-display text-[1.15rem] font-medium leading-[1.6] text-[var(--color-ink)] sm:pr-16 sm:text-[1.3rem] lg:mt-[3rem] lg:pr-[8rem] lg:text-[1.7rem] lg:leading-[1.45]">
              “{item.text}”
            </blockquote>
            <figcaption className="mt-7 flex flex-wrap items-center gap-4 border-t border-[var(--color-border-strong)] pt-6 lg:mt-[4rem] lg:gap-[2rem] lg:border-t-[0.0625rem] lg:pt-[3.6rem]">
              <span className="relative size-14 shrink-0 overflow-hidden rounded-full ring-4 ring-[var(--color-bg-card)] lg:size-[4.8rem] lg:ring-[0.5rem]">
                <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 5vw, 56px" className="object-cover" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.7rem]">{item.name}</span>
                <span className="block font-sans text-[0.85rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{item.role}</span>
              </span>
              <Stars count={item.stars} />
            </figcaption>
          </figure>

          <div className="mt-6 flex items-center justify-between gap-4 lg:mt-[3.2rem]">
            <div className="flex flex-wrap gap-1.5 lg:gap-[0.8rem]">
              {data.items.map((review, dot) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setIndex(dot)}
                  aria-label={fill(data.showLabel, { name: review.name })}
                  aria-current={dot === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-[width,background-color] duration-300 lg:h-[0.8rem] ${dot === index ? "w-8 bg-[var(--color-brand)] lg:w-[4.4rem]" : "w-2 bg-[var(--color-border-strong)] hover:bg-[var(--color-ink)] lg:w-[0.8rem]"}`}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-2.5 lg:gap-[1.2rem]">
              {[
                { step: -1, label: data.previousLabel, icon: "PiArrowLeftBold" },
                { step: 1, label: data.nextLabel, icon: "PiArrowRightBold" },
              ].map((control) => (
                <button
                  key={control.icon}
                  type="button"
                  onClick={() => go(control.step)}
                  aria-label={control.label}
                  className="grid size-12 place-items-center rounded-sm border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-brand)] lg:size-[4.8rem] lg:border-[0.0625rem]"
                >
                  <Icon name={control.icon} className="size-5 lg:size-[2rem]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
