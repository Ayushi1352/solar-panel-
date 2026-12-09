import { Icon } from "@/components/ui/Icon";
import type { StarsProps } from "@/types/templates.types";

/** A row of blue stars, the missing ones faint (the count comes from templates.json) */
export const Stars = ({ count, max = 5, className = "size-4 lg:size-[1.4rem]" }: StarsProps) => (
  <span className="flex items-center gap-0.5 lg:gap-[0.2rem]" aria-hidden="true">
    {Array.from({ length: max }, (_, index) => (
      <Icon key={index} name="PiStarFill" className={`${className} ${index < Math.round(count) ? "text-[var(--color-brand)]" : "text-[var(--color-border-strong)]"}`} />
    ))}
  </span>
);
