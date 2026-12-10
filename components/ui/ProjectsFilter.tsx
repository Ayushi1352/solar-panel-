"use client";

import { useRef, useState } from "react";
import type { ProjectItem, OptionItem, PaginationData } from "@/types/templates.types";
import { Pagination } from "@/components/ui/Pagination";
import { ProjectCard } from "@/components/ui/ProjectCard";

type Props = {
  items: ProjectItem[];
  filters: OptionItem[];
  filterLabel: string;
  detailsText: string;
  pagination?: PaginationData;
};

/** Cards on one page of the projects page: two rows of four from 1024px up */
const PER_PAGE = 8;

/**
 * The projects page's pills and grid: the first pill shows every project, the others only the projects of that
 * `category`. Four columns from 1024px up, two on tablets, one on phones; the pills scroll sideways on phones.
 * With `pagination`, the cards come `PER_PAGE` at a time with the page numbers under them (see Pagination). Choosing a
 * pill goes back to page 1; changing page scrolls back up to the pills.
 */
export const ProjectsFilter = ({
  items,
  filters,
  filterLabel,
  detailsText,
  pagination,
}: Props) => {
  const [active, setActive] = useState(filters[0]?.id ?? "");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const shown = active === filters[0]?.id ? items : items.filter((item) => item.category === active);
  const perPage = pagination ? PER_PAGE : shown.length;
  const pageCount = Math.max(1, Math.ceil(shown.length / perPage));
  const current = Math.min(page, pageCount);
  const start = pagination ? (current - 1) * perPage : 0;
  const visible = pagination ? shown.slice(start, start + perPage) : shown;

  const goTo = (next: number) => {
    setPage(next);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div ref={top} role="group" aria-label={filterLabel} className="-mx-4 mt-8 flex scroll-mt-28 gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-[4rem] lg:scroll-mt-[14rem] lg:gap-[1.2rem]">
        {filters.map((filter) => {
          const current = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={current}
              onClick={() => {
                setActive(filter.id);
                setPage(1);
              }}
              className={`shrink-0 whitespace-nowrap rounded-sm border px-5 py-2.5 font-sans text-[0.9rem] font-semibold transition-colors lg:border-[0.0625rem] lg:px-[2.4rem] lg:py-[1.2rem] lg:text-[1.2rem] ${
                current
                  ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-[var(--color-white)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-4 lg:gap-[1.6rem]">
        {visible.map((item) => (
          <li key={item.id} className="min-w-0">
            <ProjectCard item={item} detailsText={detailsText} />
          </li>
        ))}
      </ul>
      {pagination && <Pagination data={pagination} current={current} count={pageCount} onChange={goTo} />}
    </>
  );
};
