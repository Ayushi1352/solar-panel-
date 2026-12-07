"use client";

import { useEffect, useRef, useState } from "react";
import type { StatsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/layout";
import { prefersReducedMotion } from "@/components/ui/reducedMotion";
import { formatNumber } from "@/components/ui/text";

/** A figure that counts up from zero the first time it scrolls into view (the server and reduced motion show the final figure) */
const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1600);
        setShown(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    // the figure starts from zero only once it is certain to be animated
    frame = requestAnimationFrame(() => setShown(0));
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{formatNumber(shown)}</span>;
};

/**
 * A band of four figures that overlaps the edge between two sections: an amber card with navy figures, split into four
 * cells by thin navy lines, each with a small icon, the figure counting up and its label. Two by two on phones and
 * tablets.
 */
export const StatsSection = ({ data }: { data?: StatsData }) => {
  if (!data) return null;

  return (
    <section className="bg-[linear-gradient(var(--color-bg-main)_50%,var(--color-bg-tint)_50%)]">
      <div className={container}>
        <dl data-reveal className="grid grid-cols-2 overflow-hidden rounded-sm bg-[var(--color-brand)] lg:grid-cols-4">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              className={`flex min-w-0 flex-col-reverse justify-end gap-1 border-[var(--color-brand-deep)] p-5 sm:p-7 lg:gap-[0.8rem] lg:p-[3.2rem] ${index % 2 ? "border-l" : ""} ${index > 1 ? "border-t lg:border-t-0" : ""} ${
                index ? "lg:border-l" : ""
              }`}
            >
              <dt className="font-sans text-[0.85rem] font-medium leading-snug text-[var(--color-ink)] lg:text-[1.25rem]">{item.label}</dt>
              <dd className="flex items-center gap-3 font-display text-[1.9rem] font-bold leading-none tracking-[-0.03em] text-[var(--color-ink)] sm:text-[2.4rem] lg:gap-[1.4rem] lg:text-[3rem]">
                <Icon name={item.icon} className="size-6 shrink-0 lg:size-[3.6rem]" />
                <span className="whitespace-nowrap">
                  <CountUp value={item.value} />
                  {item.suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
