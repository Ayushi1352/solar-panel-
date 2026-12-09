import Link from "next/link";
import type { BlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * The latest posts on white: the heading centred, three blog cards in a row from 1024px up (two on tablets, where the third
 * is left out; one on phones), and the outlined "All articles" button centred
 * under them. Also used for "Related articles" under a post.
 */
export const BlogsSection = ({ data, tone = "white" }: { data?: BlogsData; tone?: "white" | "main" | "tint" }) => {
  if (!data) return null;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : tone === "main" ? "bg-[var(--color-bg-main)]" : "bg-[var(--color-bg-card)]"} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-[2.8rem]">
          {data.items.slice(0, 3).map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 120} className={`min-w-0 ${index === 2 ? "sm:max-lg:hidden" : ""}`}>
              <BlogCard item={item} readMoreText={data.readMoreText} />
            </li>
          ))}
        </ul>
        {data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-10 flex justify-center lg:mt-[4rem]">
            <Link href={data.buttonUrl} className={`${lightOutlineButtonClass} ${buttonSize}`}>
              {data.buttonText}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};
