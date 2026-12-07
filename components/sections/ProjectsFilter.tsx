"use client";

import { useState } from "react";
import type { OptionItem, ProjectItem } from "@/types/templates.types";
import { ProjectCard } from "@/components/ui/ProjectCard";

/**
 * The projects page's pills and grid: the first pill shows every project, the others only the projects of that
 * `category`. Three columns from 1024px up, two on tablets, one on phones; the pills scroll sideways on phones.
 */
export const ProjectsFilter = ({ items, filters, filterLabel, detailsText }: { items: ProjectItem[]; filters: OptionItem[]; filterLabel: string; detailsText: string }) => {
  const [active, setActive] = useState(filters[0]?.id ?? "");
  const shown = active === filters[0]?.id ? items : items.filter((item) => item.category === active);

  return (
    <>
      <div role="group" aria-label={filterLabel} className="-mx-4 mt-8 flex gap-2.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-[4rem] lg:gap-[1.2rem]">
        {filters.map((filter) => {
          const current = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={current}
              onClick={() => setActive(filter.id)}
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
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-[2.4rem]">
        {shown.map((item) => (
          <li key={item.id} className="min-w-0">
            <ProjectCard item={item} detailsText={detailsText} />
          </li>
        ))}
      </ul>
    </>
  );
};
