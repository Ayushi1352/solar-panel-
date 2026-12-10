import Link from "next/link";
import type { SitemapData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: SitemapData;
};

/**
 * Every page of the site in one place, on the light blue-grey band: the heading, then one white card per group (main
 * pages, services, company, help & legal) in four columns from 1024px up, two on tablets, one on phones. Each card has
 * a blue icon tile, the group's title and its pages as links with a small arrow that slides on hover.
 */
export const Sitemap = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.groups.map((group) => (
            <div key={group.id} data-reveal className="min-w-0 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-card)] p-5 lg:p-[2.8rem]">
              <div className="flex items-center gap-3 border-b border-[var(--color-border)] pb-4 lg:gap-[1.2rem] lg:pb-[1.8rem]">
                <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[4.4rem]">
                  <Icon name={group.icon} className="size-5 lg:size-[2rem]" />
                </span>
                <h2 className="font-display text-[1.05rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]">{group.title}</h2>
              </div>
              <ul className="mt-3 lg:mt-[1.4rem]">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link href={link.url} className="group flex items-center justify-between gap-3 py-2 font-sans text-[0.95rem] text-[var(--color-text-soft)] transition-colors hover:text-[var(--color-brand-deep)] lg:py-[0.8rem] lg:text-[1.25rem]">
                      {link.label}
                      <Icon name="PiArrowRightBold" className="size-3.5 shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--color-brand)] lg:size-[1.2rem]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
