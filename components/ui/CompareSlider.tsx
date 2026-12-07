"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";

type CompareSliderProps = {
  firstImage: string;
  firstImageAlt: string;
  secondImage: string;
  secondImageAlt: string;
  firstLabel: string;
  secondLabel: string;
  handleLabel: string;
  /** extra marks drawn over the second image (the thermal hot spots) */
  children?: ReactNode;
  className?: string;
};

/**
 * Two photos of the same panels on top of each other, split by a line the visitor drags (or moves with the arrow keys:
 * it is a range input stretched over the whole picture). The first photo shows on the left of the line, the second on
 * the right. A round amber handle with two arrows sits on the line; each side has its label on a frosted chip.
 */
export const CompareSlider = ({ firstImage, firstImageAlt, secondImage, secondImageAlt, firstLabel, secondLabel, handleLabel, children, className = "" }: CompareSliderProps) => {
  const [position, setPosition] = useState(50);

  return (
    <div className={`relative isolate select-none overflow-hidden ${className}`}>
      <Image src={secondImage} alt={secondImageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
      {children}
      <div className="absolute inset-0 -z-10" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={firstImage} alt={firstImageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>

      <span className="absolute left-3 top-3 rounded-sm bg-[var(--color-glass)] px-3 py-1 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-chalk)] lg:left-[2rem] lg:top-[2rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
        {firstLabel}
      </span>
      <span className="absolute right-3 top-3 rounded-sm bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink)] lg:right-[2rem] lg:top-[2rem] lg:px-[1.4rem] lg:py-[0.6rem] lg:text-[1.05rem]">
        {secondLabel}
      </span>

      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-[var(--color-brand)] lg:w-[0.25rem]" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
          <svg viewBox="0 0 24 24" className="size-5 lg:size-[2.4rem]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 6-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        aria-label={handleLabel}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
};
