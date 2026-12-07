import Image from "next/image";
import Link from "next/link";
import type { BreadcrumbData, GlobalUIData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { container } from "@/components/ui/layout";

/**
 * The banner at the top of every inner page: a compact dark blue band with the solar panels photo showing through on
 * the right. The path ("Home › Services › Solar Panel Cleaning") in small text, the page title and a line of text,
 * all on the left, and a blue line along its foot. Kept short so the page's content starts soon after it.
 */
export const Breadcrumb = ({ data, globalUI }: { data?: BreadcrumbData; globalUI: GlobalUIData }) => {
  if (!data) return null;

  return (
    <section className="relative isolate overflow-hidden border-b-4 border-[var(--color-brand)] bg-[var(--color-ink)] lg:border-b-[0.4rem]">
      <div className="absolute inset-0 -z-20 opacity-35 lg:left-[35%] lg:opacity-100">
        <Image src={globalUI.breadcrumbImage} alt={globalUI.breadcrumbImageAlt} fill priority sizes="(min-width: 1024px) 65vw, 100vw" className="object-cover" />
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[var(--color-shade-mid)] lg:bg-[linear-gradient(90deg,var(--color-ink)_35%,var(--color-shade-mid)_65%,var(--color-shade-soft)_100%)]"
      />
      <div className={`${container} pb-12 pt-28 sm:pt-32 lg:pb-[5.6rem] lg:pt-[17rem]`}>
        <nav data-reveal aria-label={globalUI.breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[0.82rem] lg:gap-x-[0.8rem] lg:text-[1.1rem]">
            {data.paths.map((path, index) => (
              <li key={path.id} className="flex items-center gap-2 lg:gap-[0.8rem]">
                {index > 0 && <Icon name={globalUI.breadcrumbSeparatorIcon} className="size-3 text-[var(--color-chalk-50)] lg:size-[1rem]" />}
                {path.url ? (
                  <Link href={path.url} className="text-[var(--color-chalk-70)] transition-colors hover:text-[var(--color-white)]">
                    {path.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-medium text-[var(--color-brand-light)]">
                    {path.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1
          data-reveal
          className="mt-3 max-w-[40rem] break-words font-display text-[length:clamp(1.7rem,7vw,2.4rem)] font-semibold leading-[1.15] text-[var(--color-white)] lg:mt-[1.6rem] lg:max-w-[80rem] lg:text-[4.2rem] lg:leading-[1.2]"
        >
          {data.title}
        </h1>
        <p data-reveal className="mt-3 max-w-[36rem] font-sans text-[0.95rem] leading-[1.7] text-[var(--color-chalk-70)] lg:mt-[1.4rem] lg:max-w-[64rem] lg:text-[1.25rem] lg:leading-[2.05rem]">
          {data.text}
        </p>
      </div>
    </section>
  );
};
