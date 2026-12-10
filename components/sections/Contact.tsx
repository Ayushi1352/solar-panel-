import type { ContactData, EnquiryFormData, CompanyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, scrollMargin, sectionSpace } from "@/components/ui/classes";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

type Props = {
  data?: ContactData;
  form?: EnquiryFormData;
  company: CompanyData;
};

/**
 * The contact page, on the light page.
 * First the contact details as four cards in a row from 1024px up (two on tablets, one on phones): a blue icon
 * tile, the title and the lines, on white cards with a thin border and a soft shadow; the cards with a link lift and turn
 * navy on hover.
 * Then from 1024px up the form in a white card on the left (the heading over it) and on the right the map, the two the
 * same height. Phones and tablets: the form, then the map.
 */
export const Contact = ({ data, form, company }: Props) => {
  if (!data) return null;
  const contacts = company.contactItems.filter((item) => item.id !== "hours");

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={container}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[2.4rem]">
          {contacts.map((item, index) => {
            const body = (
              <>
                <span className="grid size-12 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                  <Icon name={item.icon} className="size-6 lg:size-[2.8rem]" />
                </span>
                <span className="mt-4 block font-display text-[1.1rem] font-semibold text-[var(--color-ink)] transition-colors group-hover:text-[var(--color-chalk)] lg:mt-[2.4rem] lg:text-[1.8rem]">{item.title}</span>
                <span className="mt-1.5 block whitespace-pre-line break-words font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] transition-colors group-hover:text-[var(--color-chalk-70)] lg:mt-[0.8rem] lg:text-[1.25rem] lg:leading-[2rem]">
                  {item.lines.join("\n")}
                </span>
              </>
            );
            const card =
              "group block h-full rounded-sm border border-[var(--color-text-muted)] bg-[var(--color-bg-card)] p-5 shadow-[0_1rem_3rem_var(--color-shadow-soft)] transition-[background-color,border-color,transform] duration-300 sm:p-6 lg:border-[0.0625rem] lg:p-[3.2rem]";
            return (
              <li key={item.id} data-reveal data-reveal-delay={index * 90} className="min-w-0">
                {item.url ? (
                  <a href={item.url} {...external(item.url)} className={`${card} hover:-translate-y-1 hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)]`}>
                    {body}
                  </a>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-8 lg:mt-[4rem] lg:grid-cols-[1fr_54rem] lg:gap-[4rem]">
          <div data-reveal className="min-w-0 rounded-sm border border-[var(--color-text-muted)] bg-[var(--color-bg-card)] p-5 shadow-[0_1rem_3rem_var(--color-shadow-soft)] sm:p-8 lg:border-[0.0625rem] lg:p-[3.2rem]">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} />
            <div className="mt-6 lg:mt-[2.8rem]">
              <EnquiryForm data={form} />
            </div>
          </div>
          <div data-reveal className="relative min-h-[20rem] min-w-0 overflow-hidden rounded-sm bg-[var(--color-bg-tint)] lg:min-h-[40rem]">
            <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 grayscale-[0.4]" />
          </div>
        </div>
      </div>
    </section>
  );
};
