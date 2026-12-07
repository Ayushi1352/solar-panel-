import type { CompanyData, ContactData, EnquiryFormData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, scrollMargin, sectionSpace } from "@/components/ui/layout";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * The contact page, on the light page.
 * First the contact details as four cards in a row from 1024px up (two on tablets, one on phones): an amber icon
 * tile, the title and the lines; the cards with a link lift and turn navy on hover.
 * Then from 1024px up the form in a white card on the left (the heading over it) and on the right the map with the
 * opening hours in a navy card under it. Phones and tablets: the form, then the map and the hours.
 */
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: EnquiryFormData; company: CompanyData }) => {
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
            const card = "group block h-full rounded-sm bg-[var(--color-bg-card)] p-5 transition-[background-color,transform] duration-300 sm:p-6 lg:p-[3.2rem]";
            return (
              <li key={item.id} data-reveal data-reveal-delay={index * 90} className="min-w-0">
                {item.url ? (
                  <a href={item.url} {...external(item.url)} className={`${card} hover:-translate-y-1 hover:bg-[var(--color-ink)]`}>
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
          <div data-reveal className="min-w-0 rounded-sm bg-[var(--color-bg-card)] p-5 sm:p-8 lg:p-[3.2rem]">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.form.text} />
            <div className="mt-8 lg:mt-[4rem]">
              <p className="mb-5 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:mb-[2.4rem] lg:text-[1.8rem]">{data.form.title}</p>
              <EnquiryForm data={form} />
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-5 lg:gap-[2.4rem]">
            <div data-reveal className="relative min-h-[20rem] flex-1 overflow-hidden rounded-sm bg-[var(--color-bg-tint)] lg:min-h-[48rem]">
              <iframe src={data.map.url} title={data.map.title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 size-full border-0 grayscale-[0.4]" />
            </div>
            <div data-reveal className="rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:p-[3.2rem]">
              <p className="flex items-center gap-3 font-display text-[1.15rem] font-semibold text-[var(--color-chalk)] lg:gap-[1.2rem] lg:text-[1.7rem]">
                <Icon name={data.hours.icon} className="size-6 text-[var(--color-brand)] lg:size-[2.6rem]" />
                {data.hours.title}
              </p>
              <dl className="mt-4 lg:mt-[2rem]">
                {data.hours.items.map((row) => (
                  <div key={row.id} className="flex justify-between gap-4 border-b border-dashed border-[var(--color-ink-line)] py-3 last:border-b-0 lg:border-b-[0.0625rem] lg:py-[1.6rem]">
                    <dt className="font-sans text-[0.9rem] text-[var(--color-chalk-70)] lg:text-[1.25rem]">{row.day}</dt>
                    <dd className="text-right font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] lg:text-[1.25rem]">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
