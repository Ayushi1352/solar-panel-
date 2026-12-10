"use client";

import { useRef, useState } from "react";
import type { ServiceItem, OptionItem, PaginationData } from "@/types/templates.types";
import { Pagination } from "@/components/ui/Pagination";
import { ServiceCard } from "@/components/ui/ServiceCard";

type Props = {
  items: ServiceItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
};

/** Cards on one page of the services page: three rows of three from 1024px up */
const PER_PAGE = 9;

/**
 * The services page's pills and cards: the first pill ("All") shows every service, the others only the services whose
 * `categories` hold that pill's id. The chosen pill is navy, the others outlined. On phones the pills scroll sideways in one row instead of wrapping.
 * With `pagination`, the cards come `PER_PAGE` at a time with the page numbers under them (see Pagination). Choosing a
 * pill goes back to page 1; changing page scrolls back up to the pills.
 */
export const ServicesFilter = ({
  items,
  filters,
  filterLabel,
  detailsText,
  pagination,
}: Props) => {
  const [active, setActive] = useState(filters[0]?.id ?? "");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const all = active === filters[0]?.id;

  const shown = items.filter((item) => all || item.categories.includes(active));
  const perPage = pagination ? PER_PAGE : shown.length;
  const pageCount = Math.max(1, Math.ceil(shown.length / perPage));
  const current = Math.min(page, pageCount);
  const visible = pagination ? shown.slice((current - 1) * perPage, current * perPage) : shown;

  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div ref={top} role="group" aria-label={filterLabel} className="-mx-4 mt-8 flex scroll-mt-28 gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-[4rem] lg:scroll-mt-[14rem] lg:gap-[1.2rem]">
        {filters.map((filter) => {
          const selected = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setActive(filter.id);
                setPage(1);
              }}
              className={`shrink-0 whitespace-nowrap rounded-sm border px-5 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.2rem] lg:text-[1.2rem] ${
                selected
                  ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2.4rem]">
        {visible.map((item) => (
          <li key={item.id} className="min-w-0">
            <ServiceCard item={item} detailsText={detailsText} />
          </li>
        ))}
      </ul>

      {pagination && <Pagination data={pagination} current={current} count={pageCount} onChange={goTo} />}
    </>
  );
};
