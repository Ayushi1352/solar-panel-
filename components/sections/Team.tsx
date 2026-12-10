import Image from "next/image";
import Link from "next/link";
import type { TeamData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, lightOutlineButtonClass, container, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data?: TeamData;
  limit?: number;
  tone?: "white" | "tint";
};

/**
 * The team as tall portrait cards. A centred heading, then one card per person: the 4:5 photo fills the card with a
 * navy fade at the foot, where the name (white), the role (light blue) and a thin blue line sit on the photo. On hover
 * the photo zooms in slightly, the line grows and the social links slide in as a column of white squares on the right
 * (on touch screens they stay visible).
 * Under the cards the outlined "Meet the whole team" button is centred (only with `limit`, the about page).
 * Four in a row from 1024px up (the about page shows the first four, `limit`), two on tablets, one on phones.
 */
export const Team = ({ data, limit, tone = "white" }: Props) => {
  if (!data) return null;
  const people = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${tone === "tint" ? "bg-[var(--color-bg-tint)]" : "bg-[var(--color-bg-main)]"} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:grid-cols-4 lg:gap-[2rem]">
          {people.map((person, index) => (
            <li key={person.id} data-reveal data-reveal-delay={(index % 4) * 90} className="group relative aspect-[4/5] min-w-0 overflow-hidden rounded-sm bg-[var(--color-ink)]">
              <Image src={person.image} alt={person.imageAlt} fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink-55)] to-transparent" />
              <ul className="absolute right-3 top-3 flex flex-col gap-1.5 transition-[opacity,transform] duration-300 lg:right-[1.8rem] lg:top-[1.8rem] lg:translate-x-4 lg:gap-[0.6rem] lg:opacity-0 lg:group-focus-within:translate-x-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
                {person.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      aria-label={`${person.name} – ${social.label}`}
                      {...external(social.url)}
                      className="grid size-8 place-items-center rounded-sm bg-[var(--color-white)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[3.6rem]"
                    >
                      <Icon name={social.icon} className="size-4 lg:size-[1.6rem]" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 lg:p-[2.4rem]">
                <h3 className="font-display text-[0.98rem] font-semibold text-[var(--color-white)] lg:text-[1.7rem]">{person.name}</h3>
                <p className="mt-0.5 font-sans text-[0.78rem] text-[var(--color-brand-light)] lg:mt-[0.4rem] lg:text-[1.15rem]">{person.role}</p>
                <span aria-hidden="true" className="mt-2 block h-[2px] w-6 bg-[var(--color-brand)] transition-[width] duration-300 group-hover:w-14 lg:mt-[1.2rem] lg:w-[3rem] lg:group-hover:w-[6rem]" />
              </div>
            </li>
          ))}
        </ul>
        {limit && data.buttonText && data.buttonUrl && (
          <div data-reveal className="mt-8 flex justify-center lg:mt-[4rem]">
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
