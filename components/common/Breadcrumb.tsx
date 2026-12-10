import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/classes";

type Props = {
  data?: BreadcrumbData;
  globalUI: GlobalUIData;
};

/**
 * The banner at the top of every inner page: the solar panels photo across the full width under a navy shade that is
 * dark on the left and clears to the right. On the left only the page title in large white letters and, under it, the
 * path ("Home → About Us") on a pill with a faint outline, the current page in light blue.
 */
export const Breadcrumb = ({ data, globalUI }: Props) => {
  if (!data) return null;

  return (
    <section className="relative isolate overflow-hidden bg-[var(--color-ink)]">
      <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-shade)_0%,var(--color-shade-mid)_45%,var(--color-shade-soft)_100%)]"
      />
      <div className={`${container} flex min-h-[17rem] flex-col justify-end pb-12 pt-28 sm:min-h-[19rem] lg:min-h-[44rem] lg:pb-[7rem] lg:pt-[17rem]`}>
        <h1
          data-reveal
          className="max-w-[40rem] break-words font-display text-[length:clamp(2rem,9vw,2.9rem)] font-semibold leading-[1.1] text-[var(--color-white)] md:text-[3.2rem] lg:max-w-[90rem] lg:text-[5.6rem]"
        >
          {data.title}
        </h1>
        <nav data-reveal aria-label={globalUI.breadcrumbLabel} className="mt-5 lg:mt-[2.8rem]">
          <ol className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-[var(--color-chalk-30)] px-4 py-2 font-sans text-[0.8rem] font-medium sm:gap-x-3 sm:rounded-full sm:px-5 sm:py-2.5 sm:text-[0.9rem] lg:gap-x-[1.2rem] lg:px-[2.4rem] lg:py-[1.2rem] lg:text-[1.25rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex items-center gap-2 sm:gap-3 lg:gap-[1.2rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-chalk-70)] sm:size-3.5 lg:size-[1.3rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-white)] transition-colors hover:text-[var(--color-brand-light)]">
                    {path.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[var(--color-brand-light)]">
                    {path.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
};
