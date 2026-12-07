import type { BatteryHealthData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/** A ring meter: a faint track and a green (or amber under 70%) arc filled to `value` percent */
const Ring = ({ value }: { value: number }) => {
  const length = 2 * Math.PI * 42;
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="size-full -rotate-90">
      <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-ink-line)" strokeWidth="8" />
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke={value < 70 ? "var(--color-brand)" : "var(--color-leaf)"}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${(length * value) / 100} ${length}`}
      />
    </svg>
  );
};

/**
 * The battery health report, on navy. The heading centred, then four ring meters in a row from 1024px up (two by two on
 * phones and tablets): each ring filled to its reading with the figure in the middle, the label and a short note under
 * it, on a navy card. Under them the checks as a white list of icon rows in two columns.
 */
export const BatteryHealth = ({ data }: { data?: BatteryHealthData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-ink)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" tone="light" />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[2.4rem]">
          {data.meters.map((meter, index) => (
            <li key={meter.id} data-reveal data-reveal-delay={index * 100} className="flex min-w-0 flex-col items-center rounded-sm bg-[var(--color-ink-card)] p-4 text-center sm:p-6 lg:p-[3.2rem]">
              <span className="relative size-24 sm:size-28 lg:size-[16rem]">
                <Ring value={meter.value} />
                <span className="absolute inset-0 grid place-items-center font-display text-[1.25rem] font-bold text-[var(--color-chalk)] sm:text-[1.5rem] lg:text-[2.6rem]">{meter.display}</span>
              </span>
              <span className="mt-3 font-display text-[0.95rem] font-semibold text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.7rem]">{meter.label}</span>
              <span className="mt-1 font-sans text-[0.78rem] leading-snug text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.15rem]">{meter.note}</span>
            </li>
          ))}
        </ul>
        <ul data-reveal className="mt-5 grid gap-x-8 rounded-sm bg-[var(--color-bg-card)] px-5 py-2 sm:px-7 md:grid-cols-2 lg:mt-[2.4rem] lg:gap-x-[4rem] lg:px-[3.6rem] lg:py-[1.6rem]">
          {data.checks.map((check) => (
            <li key={check.id} className="flex gap-4 border-b border-[var(--color-border)] py-4 last:border-b-0 md:[&:nth-last-child(2)]:border-b-0 lg:gap-[1.8rem] lg:border-b-[0.0625rem] lg:py-[2.4rem]">
              <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--color-leaf-soft)] text-[var(--color-leaf)] lg:size-[4.8rem]">
                <Icon name={check.icon} className="size-5 lg:size-[2.4rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]">{check.title}</span>
                <span className="mt-1 block font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.2rem] lg:leading-[1.9rem]">{check.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
