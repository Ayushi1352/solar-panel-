import type { Metadata } from "next";
import Link from "next/link";
import rawData from "@/data/templates.json";
import type { SolvexaTemplateData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

const templateData: SolvexaTemplateData = rawData;
const data = templateData.common.NotFound;

export const metadata: Metadata = { ...data.seo };

/**
 * The page for a missing address, on navy like every page's top (so the header reads the same over it): a fine panel
 * grid fading out from the middle, an amber glow, and a very large "404" with only its outline drawn in amber.
 * Centred under it the label, the title (the highlight in amber), the text,
 * and the amber "Back to Home" and outlined "Contact Us" buttons.
 */
export default function NotFound() {
  return (
    <main className="relative isolate flex flex-1 items-center overflow-hidden bg-[var(--color-ink)]">
      <div className="mx-auto flex max-w-[44rem] flex-col items-center px-4 pb-[var(--section-gap)] pt-32 text-center sm:px-6 sm:pt-40 lg:max-w-[96rem] lg:px-[6rem] lg:pt-[20rem]">
        <p
          aria-hidden="true"
          className="font-display text-[7.5rem] font-bold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--color-brand)] sm:text-[10rem] lg:text-[6rem] lg:[-webkit-text-stroke:0.2rem_var(--color-brand)]"
        >
          {data.code}
        </p>
        <div className="mt-5 lg:mt-[3rem]">
          <SectionLabel label={data.label} light />
        </div>
        <h1 className="mt-4 break-words font-display text-[length:clamp(1.7rem,7vw,2.6rem)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--color-chalk)] lg:mt-[2rem] lg:text-[3rem] lg:leading-[1.25]">
          {data.title} <span className="text-[var(--color-brand)]">{data.titleHighlight}</span>
        </h1>
        <p className="mt-4 max-w-[34rem] font-sans text-base leading-[1.75] text-[var(--color-chalk-70)] lg:mt-[2rem] lg:max-w-[60rem] lg:text-[1.45rem] lg:leading-[2.4rem]">{data.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:mt-[4rem] lg:gap-[1.6rem]">
          <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize}`}>
            {data.primaryButton.text}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
          </Link>
          <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize}`}>
            {data.secondaryButton.text}
          </Link>
        </div>
      </div>
    </main>
  );
}
