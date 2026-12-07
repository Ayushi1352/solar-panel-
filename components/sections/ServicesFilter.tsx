"use client";

import { useState } from "react";
import type { OptionItem, ServiceItem } from "@/types/templates.types";
import { ServiceCard } from "@/components/ui/ServiceCard";

/**
 * The services page's pills and cards: the first pill ("All") shows every service, the others only the services whose
 * `categories` hold that pill's id. The chosen pill is navy, the others outlined. The cards keep their numbers from
 * the full list. On phones the pills scroll sideways in one row instead of wrapping.
 */
export const ServicesFilter = ({ items, filters, filterLabel, detailsText }: { items: ServiceItem[]; filters: OptionItem[]; filterLabel: string; detailsText: string }) => {
  const [active, setActive] = useState(filters[0]?.id ?? "");
  const all = active === filters[0]?.id;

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
                  ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-chalk)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
      <ul className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-[3.2rem] lg:grid-cols-3 lg:gap-x-[3.2rem] lg:gap-y-[5.6rem]">
        {items.map((item, index) =>
          all || item.categories.includes(active) ? (
            <li key={item.id} className="min-w-0">
              <ServiceCard item={item} index={index} detailsText={detailsText} />
            </li>
          ) : null,
        )}
      </ul>
    </>
  );
};
