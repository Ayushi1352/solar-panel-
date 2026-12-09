import Link from "next/link";
import type { ProjectsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { ProjectsFilter } from "@/components/sections/ProjectsFilter";
import { SwipeList } from "@/components/ui/SwipeList";

/**
 * Projects. The heading, with the outlined "All projects" button on its right from 1024px up and under the cards below.
 * The projects are tall photo cards (see ProjectCard): the first four in a row from 1024px up; below that a swiped
 * slider, one card at a time on phones and two on tablets.
 * `layout="grid"` shows three in a row (the related projects under a case study).
 * The projects page passes filters: pills over a grid that shows one kind of site at a time.
 */
export const ProjectsSection = ({ data, tone = "main", layout = "row" }: { data?: ProjectsData; tone?: "main" | "tint"; layout?: "row" | "grid" }) => {
  if (!data) return null;

  // above the cards on the right from 1024px up, under them (and their dots) on phones and tablets
  const button = (placement: string) =>
    data.buttonText &&
    data.buttonUrl && (
      <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} w-fit shrink-0 ${placement}`}>
        {data.buttonText}
        <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
      </Link>
    );

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0" />
          {button("max-lg:hidden")}
        </div>

        {data.filters ? (
          <ProjectsFilter items={data.items} filters={data.filters} filterLabel={data.allLabel ?? data.label} detailsText={data.detailsText} pagination={data.pagination} />
        ) : (
          <div className="mt-8 lg:mt-[4rem]">
            <SwipeList label={data.label} className={`lg:gap-[1.6rem] ${layout === "grid" ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {data.items.slice(0, layout === "grid" ? 3 : 4).map((item, index) => (
                <li key={item.id} data-reveal data-reveal-delay={index * 90} className="flex min-w-0 shrink-0 basis-full snap-start sm:basis-[calc(50%-0.5rem)] lg:basis-auto">
                  <ProjectCard item={item} detailsText={data.detailsText} />
                </li>
              ))}
            </SwipeList>
          </div>
        )}
        {data.buttonText && data.buttonUrl && <div className="mt-6 flex justify-center lg:hidden">{button("")}</div>}
      </div>
    </section>
  );
};
