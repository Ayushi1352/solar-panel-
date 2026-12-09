"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";
import { container } from "@/components/ui/layout";
import { prefersReducedMotion } from "@/components/ui/reducedMotion";
import { fill } from "@/components/ui/text";

/** how long each slide stays before the next one fades in */
const SLIDE_TIME = 6500;

/**
 * The home page banner: a full-width photo slider. Each slide's photo sits under a navy shade that is solid on the
 * left and clears to the right; the label, the large white title (the second part in light blue, on its own line), the
 * text and the blue and outlined buttons sit on the left. The slides fade into each other every few seconds (not with
 * reduced motion, and not while the pointer is over the banner).
 * At the foot: the slide number ("01 / 03") with a line of small bars to pick a slide on the left, and square
 * previous / next buttons on the right.
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.slides.length ?? 0;

  useEffect(() => {
    if (count < 2 || paused || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), SLIDE_TIME);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  if (!data) return null;
  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative isolate overflow-hidden bg-[var(--color-ink)]"
    >
      {data.slides.map((slide, slideIndex) => (
        <div key={slide.id} aria-hidden={slideIndex !== index} className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${slideIndex === index ? "opacity-100" : "opacity-0"}`}>
          <Image src={slide.image} alt={slide.imageAlt} fill priority={slideIndex === 0} sizes="100vw" className="object-cover" />
        </div>
      ))}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-shade-mid)_0%,var(--color-shade-soft)_45%,var(--color-shade-clear)_75%)]"
      />

      <div className={`${container} flex min-h-[34rem] flex-col justify-end pb-8 pt-32 sm:min-h-[38rem] lg:min-h-[64rem] lg:pb-[4rem] lg:pt-[18rem]`}>
        {data.slides.map((slide, slideIndex) =>
          slideIndex === index ? (
            <div key={slide.id} aria-live="polite" className="max-w-[38rem] transition-[opacity,transform] duration-700 starting:translate-y-4 starting:opacity-0 lg:max-w-[70rem]">
              <p className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-light)] lg:text-[1.05rem]">{data.label}</p>
              <h1 className="mt-3 break-words font-display text-[length:clamp(1.9rem,8vw,2.9rem)] font-semibold leading-[1.15] text-[var(--color-white)] md:text-[3.1rem] lg:mt-[1.6rem] lg:text-[5.4rem] lg:leading-[1.12]">
                {slide.title}
                <span className="block font-light text-[var(--color-brand-light)]">{slide.titleHighlight}</span>
              </h1>
              <p className="mt-4 max-w-[34rem] font-sans text-[1rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[2rem] lg:max-w-[56rem] lg:text-[1.35rem] lg:leading-[2.25rem]">{slide.text}</p>
              <div className="mt-7 flex flex-wrap gap-3 lg:mt-[3.2rem] lg:gap-[1.2rem]">
                <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
                  {data.primaryButton.text}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
                <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
                  {data.secondaryButton.text}
                </Link>
              </div>
            </div>
          ) : null,
        )}

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-[var(--color-chalk-12)] pt-5 lg:mt-[7rem] lg:pt-[2.4rem]">
          <div className="flex items-center gap-4 lg:gap-[2rem]">
            <p className="font-sans text-[0.85rem] font-medium text-[var(--color-white)] lg:text-[1.15rem]">
              {String(index + 1).padStart(2, "0")} <span className="text-[var(--color-chalk-50)]">/ {String(count).padStart(2, "0")}</span>
            </p>
            <div className="flex gap-1.5 lg:gap-[0.6rem]">
              {data.slides.map((slide, slideIndex) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(slideIndex)}
                  aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className={`h-[3px] transition-[width,background-color] duration-300 lg:h-[0.3rem] ${slideIndex === index ? "w-10 bg-[var(--color-brand)] lg:w-[5rem]" : "w-5 bg-[var(--color-chalk-30)] hover:bg-[var(--color-chalk)] lg:w-[2.4rem]"}`}
                />
              ))}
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
                className="grid size-11 place-items-center border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] lg:size-[4.4rem]"
              >
                <Icon name={control.icon} className="size-4 lg:size-[1.6rem]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
