"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { VideoData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * A video story, on navy. The heading centred, then a wide poster with a large amber play button pulsing in the middle
 * and, from 768px up, the client's words on a frosted card in its bottom left corner. The play button opens the video
 * in a dark overlay (closed by the round button, the Escape key or a tap outside it).
 */
export const VideoSection = ({ data }: { data?: VideoData }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <div data-reveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/9] lg:mt-[4rem] lg:aspect-[160/70]">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1920px) 1600px, 100vw" className="object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-[var(--color-shade-soft)]" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={data.video.playLabel}
            className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] transition-transform duration-300 hover:scale-110 lg:size-[12rem]"
          >
            <Icon name="PiPlayFill" className="relative ml-1 size-8 lg:size-[4.4rem]" />
          </button>
          <figure className="absolute bottom-6 left-6 hidden max-w-[28rem] rounded-sm border border-[var(--color-chalk-12)] bg-[var(--color-glass)] p-5 md:block lg:bottom-[4rem] lg:left-[4rem] lg:max-w-[56rem] lg:border-[0.0625rem] lg:p-[3.2rem]">
            <blockquote className="font-display text-[1rem] leading-[1.6] text-[var(--color-chalk)] lg:text-[1.8rem] lg:leading-[1.45]">“{data.quote}”</blockquote>
            <figcaption className="mt-3 font-sans text-[0.85rem] lg:mt-[1.6rem] lg:text-[1.2rem]">
              <span className="font-semibold text-[var(--color-brand)]">{data.name}</span>
              <span className="text-[var(--color-chalk-70)]"> · {data.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {open && (
        <div role="dialog" aria-modal="true" aria-label={data.video.title} className="fixed inset-0 z-50 grid place-items-center bg-[var(--color-overlay)] p-4" onClick={() => setOpen(false)}>
          <div className="relative w-full max-w-[60rem] lg:max-w-[120rem]" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label={data.video.closeLabel}
              className="absolute -top-14 right-0 grid size-11 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:-top-[6rem] lg:size-[4.8rem]"
            >
              <Icon name="PiXBold" className="size-5 lg:size-[2rem]" />
            </button>
            <div className="aspect-video overflow-hidden rounded-sm bg-[var(--color-ink-deep)]">
              <iframe src={data.video.url} title={data.video.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="size-full" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
