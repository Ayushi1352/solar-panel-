"use client";

import { useState } from "react";
import type { ChecklistData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";
import { fill } from "@/components/ui/text";

/**
 * The inspection checklist as an interactive card, on the cool tint band. The heading centred, then a white card: from
 * 1024px up the groups as a navy column of tabs on the left (icon, name, how many points), and on the right the chosen
 * group's points as rows the visitor can tick, an amber progress bar over them ("12 of 40 points checked").
 * Phones and tablets: the groups scroll sideways as pills above the points.
 */
export const ChecklistSection = ({ data }: { data?: ChecklistData }) => {
  const [groupId, setGroupId] = useState(data?.groups[0]?.id ?? "");
  const [checked, setChecked] = useState<string[]>([]);
  if (!data) return null;

  const group = data.groups.find((item) => item.id === groupId) ?? data.groups[0];
  const total = data.groups.reduce((sum, item) => sum + item.items.length, 0);
  const toggle = (key: string) => setChecked((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <div data-reveal className="mt-10 overflow-hidden rounded-sm bg-[var(--color-bg-card)] lg:mt-[4rem] lg:grid lg:grid-cols-[42rem_1fr]">
          <div role="tablist" aria-label={data.label} className="flex gap-2 overflow-x-auto bg-[var(--color-ink)] p-3 lg:flex-col lg:gap-[0.8rem] lg:overflow-visible lg:p-[2.4rem]">
            {data.groups.map((item) => {
              const current = item.id === group.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={current}
                  onClick={() => setGroupId(item.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-sm px-4 py-3 text-left font-sans text-[0.9rem] font-semibold transition-colors lg:gap-[1.4rem] lg:px-[2rem] lg:py-[1.8rem] lg:text-[1.3rem] ${
                    current ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "text-[var(--color-chalk-70)] hover:bg-[var(--color-ink-card)] hover:text-[var(--color-chalk)]"
                  }`}
                >
                  <Icon name={item.icon} className="size-5 shrink-0 lg:size-[2.2rem]" />
                  <span className="whitespace-nowrap lg:flex-1 lg:whitespace-normal">{item.label}</span>
                  <span className={`rounded-sm px-2 py-0.5 text-[0.72rem] lg:px-[0.8rem] lg:py-[0.2rem] lg:text-[1rem] ${current ? "bg-[var(--color-ink)] text-[var(--color-brand)]" : "bg-[var(--color-chalk-12)]"}`}>{item.items.length}</span>
                </button>
              );
            })}
          </div>
          <div role="tabpanel" className="min-w-0 p-5 sm:p-7 lg:p-[3.2rem]">
            <div className="flex items-center justify-between gap-3 font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:text-[1.2rem]">
              <span>{fill(data.progressLabel, { checked: checked.length, total })}</span>
              <span className="text-[var(--color-brand-deep)]">{Math.round((checked.length / total) * 100)}%</span>
            </div>
            <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--color-bg-tint)] lg:mt-[1rem] lg:h-[1rem]">
              <div className="h-full rounded-full bg-[var(--color-brand)] transition-[width] duration-500" style={{ width: `${(checked.length / total) * 100}%` }} />
            </div>
            <ul className="mt-6 grid gap-2.5 md:grid-cols-2 lg:mt-[3.2rem] lg:gap-[1.2rem]">
              {group.items.map((point) => {
                const key = `${group.id}:${point}`;
                const done = checked.includes(key);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      onClick={() => toggle(key)}
                      className={`flex w-full items-start gap-3 rounded-sm border px-4 py-3 text-left font-sans text-[0.9rem] leading-snug transition-colors lg:gap-[1.2rem] lg:border-[0.0625rem] lg:px-[1.8rem] lg:py-[1.6rem] lg:text-[1.22rem] ${
                        done ? "border-[var(--color-leaf)] bg-[var(--color-leaf-soft)] text-[var(--color-ink)]" : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-ink)]"
                      }`}
                    >
                      <span className={`grid size-5 shrink-0 place-items-center rounded-sm border-2 transition-colors lg:size-[2.2rem] lg:border-[0.15rem] ${done ? "border-[var(--color-leaf)] bg-[var(--color-leaf)] text-[var(--color-white)]" : "border-[var(--color-border-strong)] text-transparent"}`}>
                        <Icon name="PiCheckBold" className="size-3 lg:size-[1.3rem]" />
                      </span>
                      {point}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
