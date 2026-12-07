import Image from "next/image";
import Link from "next/link";
import type { TeamData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { external } from "@/components/ui/links";

/**
 * The team on white. The heading on the left and the outlined "Meet the whole team" button on the right (the about
 * page); then the people in portrait cards: the photo with an amber years-of-experience chip, and a white name plate
 * overlapping its foot with the name and the role. On hover the photo zooms a little and a column of round social links
 * slides in from its right edge. Three in a row from 1024px up (`limit` shows only the first ones), two on tablets and
 * small phones in landscape, one on phones.
 */
export const TeamSection = ({ data, limit, tone = "white" }: { data?: TeamData; limit?: number; tone?: "white" | "tint" }) => {
  if (!data) return null;
  const people = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-card)]"} ${sectionSpace}`}>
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
        <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-3 lg:gap-x-[2.8rem] lg:gap-y-[5.6rem]">
          {people.map((person, index) => (
            <li key={person.id} data-reveal data-reveal-delay={(index % 3) * 120} className="group min-w-0 pb-10 lg:pb-[4rem]">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--color-bg-tint)]">
                  <Image src={person.image} alt={person.imageAlt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-sm bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.75rem] font-bold text-[var(--color-ink)] lg:left-[2rem] lg:top-[2rem] lg:px-[1.2rem] lg:py-[0.5rem] lg:text-[1.05rem]">
                    {person.experience}
                  </span>
                  <ul className="absolute right-4 top-4 flex flex-col gap-2 transition-[opacity,transform] duration-500 lg:right-[2rem] lg:top-[2rem] lg:translate-x-[6rem] lg:gap-[0.8rem] lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100">
                    {person.socials.map((social) => (
                      <li key={social.id}>
                        <a
                          href={social.url}
                          aria-label={`${person.name} – ${social.label}`}
                          {...external(social.url)}
                          className="grid size-10 place-items-center rounded-sm bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand)] lg:size-[4.4rem]"
                        >
                          <Icon name={social.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute inset-x-4 -bottom-10 rounded-sm bg-[var(--color-bg-card)] px-5 py-4 text-center transition-colors duration-500 group-hover:bg-[var(--color-ink)] lg:inset-x-[2.4rem] lg:-bottom-[5rem] lg:px-[2.4rem] lg:py-[2.4rem]">
                  <h3 className="font-display text-[1.15rem] font-semibold text-[var(--color-ink)] transition-colors duration-500 group-hover:text-[var(--color-chalk)] lg:text-[1.7rem]">{person.name}</h3>
                  <p className="mt-0.5 font-sans text-[0.85rem] font-medium text-[var(--color-brand-deep)] transition-colors duration-500 group-hover:text-[var(--color-brand)] lg:mt-[0.5rem] lg:text-[1.2rem]">{person.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
