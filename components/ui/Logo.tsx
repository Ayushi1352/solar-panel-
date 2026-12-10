import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

type Props = {
  company: CompanyData;
  className: string;
  tone?: "light" | "dark";
};

/**
 * The Solvexa logo image (templates.json → company.logo / company.logoLight): a blue tile with a white solar panel and a
 * yellow sun, beside "Solvexa" and the small spaced words SOLAR CARE. `tone` picks the version: "dark" (navy words) for
 * the white header, "light" (white words) for the navy footer and the phone menu. It is sized in em, so its size follows
 * the font size set by `className`.
 */
export const Logo = ({ company, className, tone = "light" }: Props) => (
  <Image
    src={tone === "dark" ? company.logo : company.logoLight}
    alt={company.logoAlt}
    width={company.logoWidth}
    height={company.logoHeight}
    quality={90}
    className={`block h-[2.6em] w-auto ${className}`}
  />
);
