import type { SectionLabelProps } from "@/types/templates.types";
/** The small label over a section title: blue capitals with a short blue line before them (light blue on dark blue) */
export const SectionLabel = ({ label, light = false, center = false }: SectionLabelProps) => (
  <p
    className={`flex max-w-full items-center gap-2 font-sans text-[0.75rem] font-semibold uppercase leading-tight tracking-[0.12em] lg:gap-[0.8rem] lg:text-[1rem] ${center ? "justify-center" : ""} ${
      light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand-deep)]"
    }`}
  >
    <span aria-hidden="true" className={`h-[2px] w-6 shrink-0 lg:w-[2.4rem] ${light ? "bg-[var(--color-brand-light)]" : "bg-[var(--color-brand)]"}`} />
    <span className="min-w-0">{label}</span>
  </p>
);
