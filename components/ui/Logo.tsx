import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

/**
 * The Solvexa logo: the mark (templates.json → company.logo, an amber tile with a navy sun over a tilted solar panel)
 * beside the name in the display face and the small spaced tagline under it. It is sized in em, so its size follows the
 * font size set by `className`; `tone` colours the words for navy ("light") or light ("dark") backgrounds.
 */
export const Logo = ({ company, className, tone = "light" }: { company: CompanyData; className: string; tone?: "light" | "dark" }) => (
  <span className={`flex items-center gap-[0.55em] ${className}`}>
    <Image src={company.logo} alt="" width={company.logoWidth} height={company.logoHeight} className="block size-[2.4em] shrink-0" />
    <span className="flex flex-col leading-none">
      <span className={`font-display text-[1.45em] font-bold tracking-[-0.03em] ${tone === "light" ? "text-[var(--color-chalk)]" : "text-[var(--color-ink)]"}`}>
        {company.name}
      </span>
      <span className={`mt-[0.35em] font-sans text-[0.58em] font-semibold uppercase tracking-[0.28em] ${tone === "light" ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand-deep)]"}`}>
        {company.tagline}
      </span>
    </span>
  </span>
);
