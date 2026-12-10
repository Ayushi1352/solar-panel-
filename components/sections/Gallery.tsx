"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";
import { fill } from "@/components/ui/text";

type Props = {
  data?: GalleryData;
};

const viewerButton =
  "grid size-11 place-items-center rounded-sm bg-[var(--color-chalk-12)] text-[var(--color-white)] transition-colors hover:bg-[var(--color-brand)] lg:size-[5.2rem]";

/** Photos on one page of the grid: three rows of three from 1024px up */
const PER_PAGE = 9;

/**
 * The gallery page's photos, on the light grey band. The heading centred, then the pills ("All" and one per kind of
 * work; the chosen one navy) and the photos as cards, three in a row from 1024px up (two on tablets, one on phones),
 * `PER_PAGE` at a time with the page numbers under them. Each card: the photo, and under it a white strip with the title
 * and a round arrow button. On hover the photo zooms in, a blue tint washes over it with a white expand icon in the
 * middle, and the arrow button fills blue.
 * A photo opens full screen over a dark backdrop with its title, the count, and arrows to step through every photo of
 * the chosen kind (the arrow keys work too; Escape, the cross or a click on the backdrop closes it).
 */
export const Gallery = ({ data }: Props) => {
  const [active, setActive] = useState("all");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const shown = data ? (active === "all" ? data.items : data.items.filter((item) => item.category === active)) : [];
  const current = open === null ? null : shown[open];

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((index) => (index === null ? index : (index + 1) % shown.length));
      if (event.key === "ArrowLeft") setOpen((index) => (index === null ? index : (index - 1 + shown.length) % shown.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, shown.length]);

  if (!data) return null;
  const pills = [{ id: "all", label: data.allLabel }, ...data.filters];
  const pageCount = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PER_PAGE;
  const step = (by: number) => setOpen((index) => (index === null ? index : (index + by + shown.length) % shown.length));
  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <div ref={top} role="group" aria-label={data.filterLabel} className="-mx-4 mt-8 flex scroll-mt-28 gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mt-[4rem] lg:scroll-mt-[14rem] lg:gap-[1.2rem]">
          {pills.map((pill) => {
            const selected = pill.id === active;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setActive(pill.id);
                  setPage(1);
                }}
                className={`shrink-0 whitespace-nowrap rounded-sm border px-5 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.2rem] lg:text-[1.2rem] ${
                  selected
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]"
                    : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2.4rem]">
          {shown.slice(start, start + PER_PAGE).map((item, index) => (
            <li key={item.id} className="min-w-0">
              <button
                type="button"
                onClick={() => setOpen(start + index)}
                aria-label={fill(data.openLabel, { title: item.title })}
                className="group block w-full overflow-hidden rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] text-left transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_1.6rem_4rem_var(--color-shadow)] lg:border-[0.0625rem]"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-bg-tint)]">
                  <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span aria-hidden="true" className="absolute inset-0 bg-[var(--color-brand-30)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
                  <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-[var(--color-white)] text-[var(--color-brand)] opacity-0 transition-[opacity,transform] duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:size-[6rem]">
                    <Icon name="PiArrowsOutSimpleBold" className="size-5 lg:size-[2.4rem]" />
                  </span>
                </span>
                <span className="flex items-center justify-between gap-3 px-3 py-3 sm:px-4 lg:px-[2.4rem] lg:py-[2rem]">
                  <span className="min-w-0 font-display text-[0.92rem] font-semibold text-[var(--color-ink)] lg:text-[1.5rem]">{item.title}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-brand)] transition-colors duration-300 group-hover:border-[var(--color-brand)] group-hover:bg-[var(--color-brand)] group-hover:text-[var(--color-white)] lg:size-[3.6rem]">
                    <Icon name="PiArrowUpRightBold" className="size-3.5 lg:size-[1.4rem]" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <Pagination data={data.pagination} current={currentPage} count={pageCount} onChange={goTo} />
      </div>

      {current && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={current.title} className="fixed inset-0 z-[100] flex flex-col bg-[var(--color-ink-deep-94)] p-4 lg:p-[4rem]" onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between gap-4 text-[var(--color-chalk)]" onClick={(event) => event.stopPropagation()}>
            <p className="font-display text-[1rem] font-semibold lg:text-[1.6rem]">
              {current.title}
              <span className="ml-3 font-sans text-[0.85rem] font-normal text-[var(--color-chalk-70)] lg:ml-[1.2rem] lg:text-[1.2rem]">{fill(data.counterLabel, { current: open + 1, total: shown.length })}</span>
            </p>
            <button type="button" aria-label={data.closeLabel} onClick={() => setOpen(null)} className={viewerButton} autoFocus>
              <Icon name="PiXBold" className="size-5 lg:size-[2rem]" />
            </button>
          </div>
          <div className="relative mt-4 min-h-0 flex-1 lg:mt-[2.4rem]" onClick={(event) => event.stopPropagation()}>
            <Image key={current.id} src={current.image} alt={current.imageAlt} fill sizes="100vw" className="object-contain" />
            <button type="button" aria-label={data.previousLabel} onClick={() => step(-1)} className={`${viewerButton} absolute left-0 top-1/2 -translate-y-1/2`}>
              <Icon name="PiArrowLeftBold" className="size-5 lg:size-[2rem]" />
            </button>
            <button type="button" aria-label={data.nextLabel} onClick={() => step(1)} className={`${viewerButton} absolute right-0 top-1/2 -translate-y-1/2`}>
              <Icon name="PiArrowRightBold" className="size-5 lg:size-[2rem]" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
