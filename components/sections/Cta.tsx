import Image from "next/image";
import Link from "next/link";
import type { CtaData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { introSize, titleSize } from "@/components/ui/SectionHeading";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: "main" | "tint" | "white";
};

/**
 * A large rounded banner on the light page: the aerial solar farm under a navy shade that is solid on the left and
 * clears to the right, with a thin blue frame inset in it. From 1024px up the words on the left (label, title with
 * the highlight in blue, text, the blue and outlined buttons) and on the right a frosted phone card (blue icon,
 * "Talk to an engineer", the number). Phones and tablets: everything stacked, the shade solid all over.
 */
export const Cta = ({ data, tone = "main" }: Props) => {
  if (!data) return null;
  const background = tone === "tint" ? "bg-[var(--color-bg-tint)]" : tone === "white" ? "bg-[var(--color-bg-card)]" : "bg-[var(--color-bg-main)]";

  return (
    <section className={`${background} ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="relative isolate overflow-hidden rounded-sm px-6 py-12 sm:px-10 sm:py-14 lg:px-[3.6rem] lg:py-[4rem]">
          <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1920px) 1600px, 100vw" className="-z-20 object-cover" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-shade)_30%,var(--color-shade-soft)_70%,var(--color-shade-clear)_100%)]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-sm border border-[var(--color-brand-30)] lg:inset-[2rem] lg:border-[0.0625rem]" />

          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-[6rem]">
            <div className="min-w-0 lg:max-w-[86rem]">
              <SectionLabel label={data.label} light />
              <h2 className={`mt-3 break-words font-display font-semibold tracking-[-0.01em] text-[var(--color-chalk)] lg:mt-[1.4rem] ${titleSize}`}>
                {data.title} <span className="text-[var(--color-brand)]">{data.titleHighlight}</span>
              </h2>
              {data.text && <p className={`mt-3 max-w-[38rem] font-sans text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:max-w-[64rem] ${introSize}`}>{data.text}</p>}
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-[4rem] lg:gap-[1.6rem]">
                <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} rounded-sm max-[400px]:w-full`}>
                  {data.primaryButton.text}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </Link>
                <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} rounded-sm max-[400px]:w-full`}>
                  {data.secondaryButton.text}
                </Link>
              </div>
            </div>

            <a
              href={data.phone.url}
              className="group flex w-full min-w-0 items-center gap-3 rounded-sm border border-[var(--color-chalk-12)] sm:gap-4 bg-[var(--color-glass)] p-4 transition-colors hover:border-[var(--color-brand)] sm:w-fit lg:shrink-0 lg:gap-[2rem] lg:border-[0.0625rem] lg:p-[2.8rem] lg:pr-[4rem]"
            >
              <span className="relative grid size-12 shrink-0 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] sm:size-14 lg:size-[4.8rem]">
                <Icon name={data.phone.icon} className="relative size-6 lg:size-[3rem]" />
              </span>
              <span className="min-w-0">
                <span className="block font-sans text-[0.8rem] font-medium text-[var(--color-chalk-70)] lg:text-[1.2rem]">{data.phone.label}</span>
                <span className="block whitespace-nowrap font-display text-[1.05rem] font-semibold sm:text-[1.25rem] text-[var(--color-chalk)] transition-colors group-hover:text-[var(--color-brand)] lg:text-[1.9rem]">{data.phone.text}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
