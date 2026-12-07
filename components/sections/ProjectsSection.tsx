import Link from "next/link";
import type { ProjectsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { ProjectsFilter } from "@/components/sections/ProjectsFilter";

/**
 * Projects on the light page. The heading on the left and the outlined "All projects" button on the right of it.
 * The home page shows a mosaic from 1024px up: the first project as a tall card on the left half, the next four in a
 * two-by-two grid on the right. Tablets show two columns, phones one.
 * The projects page passes filters: pills over a grid of three columns that shows one kind of site at a time.
 * `layout="grid"` shows the cards in a plain row of three (the related projects under a case study).
 */
export const ProjectsSection = ({ data, tone = "main", layout = "mosaic" }: { data?: ProjectsData; tone?: "main" | "tint"; layout?: "mosaic" | "grid" }) => {
  if (!data) return null;
  const [first, ...rest] = data.items;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[6rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} className="min-w-0 lg:max-w-[90rem]" />
          {data.buttonText && data.buttonUrl && (
            <Link data-reveal href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize} w-fit shrink-0 rounded-full`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          )}
        </div>

        {data.filters ? (
          <ProjectsFilter items={data.items} filters={data.filters} filterLabel={data.allLabel ?? data.label} detailsText={data.detailsText} />
        ) : layout === "grid" ? (
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.4rem]">
            {data.items.map((item, index) => (
              <li key={item.id} data-reveal data-reveal-delay={index * 100} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
                <ProjectCard item={item} detailsText={data.detailsText} />
              </li>
            ))}
          </ul>
        ) : (
          first && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-2 lg:gap-[2.4rem]">
              <div data-reveal className="min-w-0 sm:col-span-2 lg:col-span-1">
                <ProjectCard item={first} detailsText={data.detailsText} tall />
              </div>
              <ul className="grid min-w-0 gap-4 sm:col-span-2 sm:grid-cols-2 sm:gap-5 lg:col-span-1 lg:gap-[2.4rem]">
                {rest.slice(0, 4).map((item, index) => (
                  <li key={item.id} data-reveal data-reveal-delay={index * 90} className="min-w-0">
                    <ProjectCard item={item} detailsText={data.detailsText} />
                  </li>
                ))}
              </ul>
            </div>
          )
        )}
      </div>
    </section>
  );
};
