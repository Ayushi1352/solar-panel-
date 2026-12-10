"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { StatsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container, sectionSpace } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: StatsData;
};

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
 * A band of figures over the aerial solar farm photo under an even navy shade: four cells side by side from 1024px up
 * (two by two on phones and tablets), split by faint lines. Each cell has a blue icon tile, the figure in large white
 * numbers counting up the first time it scrolls into view, and its label, all centred.
 */
export const Stats = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <Image src={data.image} alt={data.imageAlt} fill sizes="100vw" className="-z-20 object-cover" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--color-shade)]" />
      <div className={container}>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              data-reveal-delay={index * 100}
              className={`flex min-w-0 flex-col items-center gap-3 border-[var(--color-chalk-12)] px-3 text-center lg:gap-[1.4rem] lg:px-[2.4rem] lg:py-0 ${index < 2 ? "pb-6" : "pt-6"} ${index % 2 ? "border-l" : ""} ${
                index > 1 ? "border-t lg:border-t-0" : ""
              } ${index ? "lg:border-l" : ""}`}
            >
              <span aria-hidden="true" className="grid size-12 place-items-center bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[5.6rem]">
                <Icon name={item.icon} className="size-6 lg:size-[2.6rem]" />
              </span>
              <dt className="sr-only">{item.label}</dt>
              <dd className="whitespace-nowrap font-display text-[2rem] font-semibold leading-none text-[var(--color-white)] sm:text-[2.4rem] lg:text-[4.4rem]">
                <CountUp value={item.value} />
                {item.suffix}
              </dd>
              <dd aria-hidden="true" className="font-sans text-[0.85rem] leading-snug text-[var(--color-chalk-70)] lg:text-[1.2rem]">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
