import Link from "next/link";
import type { CompanyData, FooterData, LinkItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { container } from "@/components/ui/classes";
import { external } from "@/components/ui/links";

type Props = {
  data: FooterData;
  company: CompanyData;
  links: LinkItem[];
};

/**
 * Navy, on every page. Four columns from 1024px up: the logo, the text and round social links; two link lists (picked
 * by id from the header's links, passed in by the layout); and the contact lines with their icons. Tablets show two
 * columns, phones one. A thin line, then the copyright and the
 * small links at the foot. A faint panel grid fades in behind the top right corner.
 */
export const Footer = ({ data, company, links }: Props) => {
  const contacts = data.contactIds
    .map((id) => company.contactItems.find((item) => item.id === id))
    .filter((item): item is CompanyData["contactItems"][number] => Boolean(item));

  return (
    <footer className="relative isolate overflow-hidden bg-[var(--color-ink)] text-[var(--color-chalk-70)]">
      <div className={`${container} pt-6 lg:pt-[1.5rem]`}>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1.2fr] lg:gap-[6rem] lg:py-[4rem]">
          <div className="min-w-0">
            <Link href="/" aria-label={company.logoAlt} className="inline-block">
              <Logo company={company} className="text-[0.95rem] lg:text-[1.5rem]" />
            </Link>
            <p className="mt-5 max-w-[26rem] font-sans text-[0.95rem] leading-[1.75] lg:mt-[2.4rem] lg:max-w-[40rem] lg:text-[1.25rem] lg:leading-[2.2rem]">{data.description}</p>
            <ul aria-label={data.socialLabel} className="mt-6 flex flex-wrap gap-2.5 lg:mt-[3rem] lg:gap-[1rem]">
              {data.socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    aria-label={link.label}
                    {...external(link.url)}
                    className="grid size-10 place-items-center rounded-sm border border-[var(--color-chalk-12)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] lg:size-[4.4rem] lg:border-[0.0625rem]"
                  >
                    <Icon name={link.icon} className="size-[1.1rem] lg:size-[1.7rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {data.linkGroups.map((group) => (
            <div key={group.id} className="min-w-0">
              <p className="font-display text-[1.1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{group.title}</p>
              <span aria-hidden="true" className="mt-3 block h-[3px] w-10 rounded-full bg-[var(--color-brand)] lg:mt-[1.4rem] lg:h-[0.25rem] lg:w-[4rem]" />
              <ul className="mt-5 space-y-3 lg:mt-[2.4rem] lg:space-y-[1.4rem]">
                {group.linkIds.map((id) => {
                  const link = links.find((item) => item.id === id);
                  if (!link) return null;
                  return (
                    <li key={id}>
                      <Link href={link.url} className="group inline-flex items-center gap-2 font-sans text-[0.95rem] transition-colors hover:text-[var(--color-brand)] lg:gap-[0.8rem] lg:text-[1.25rem]">
                        <Icon name="PiCaretRightBold" className="size-3 text-[var(--color-brand)] transition-transform group-hover:translate-x-0.5 lg:size-[1rem]" />
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="min-w-0">
            <p className="font-display text-[1.1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{data.contactTitle}</p>
            <span aria-hidden="true" className="mt-3 block h-[3px] w-10 rounded-full bg-[var(--color-brand)] lg:mt-[1.4rem] lg:h-[0.25rem] lg:w-[4rem]" />
            <ul className="mt-5 space-y-5 lg:mt-[2.4rem] lg:space-y-[2.2rem]">
              {contacts.map((item) => {
                const lines = <span className="whitespace-pre-line">{item.lines.join("\n")}</span>;
                return (
                  <li key={item.id} className="flex gap-3 lg:gap-[1.4rem]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[var(--color-ink-card)] text-[var(--color-brand)] lg:size-[4.4rem]">
                      <Icon name={item.icon} className="size-5 lg:size-[1.9rem]" />
                    </span>
                    <span className="min-w-0 font-sans text-[0.92rem] leading-[1.6] lg:text-[1.2rem] lg:leading-[1.9rem]">
                      <span className="block text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-chalk-50)] lg:text-[1rem]">{item.title}</span>
                      {item.url ? (
                        <a href={item.url} {...external(item.url)} className="break-words text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand)]">
                          {lines}
                        </a>
                      ) : (
                        <span className="text-[var(--color-chalk)]">{lines}</span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--color-ink-line)] py-6 font-sans text-[0.85rem] sm:items-center sm:text-center lg:flex-row lg:justify-between lg:border-t-[0.0625rem] lg:py-[2.8rem] lg:text-left lg:text-[1.15rem]">
          <p>
            {data.copyrightText}{" "}
            <span className="whitespace-nowrap">
              {data.poweredBy.text}{" "}
              <a href={data.poweredBy.url} {...external(data.poweredBy.url)} className="font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand)]">
                {data.poweredBy.label}
              </a>
            </span>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:justify-center lg:gap-x-[2.8rem]">
            {data.bottomLinks.map((link) => (
              <li key={link.id}>
                <Link href={link.url} className="transition-colors hover:text-[var(--color-brand)]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};
