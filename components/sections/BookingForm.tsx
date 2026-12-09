"use client";

import { useId } from "react";
import type { BookingData } from "@/types/templates.types";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { fieldClass, fieldLabel } from "@/components/ui/formStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { useDummySubmit } from "@/components/ui/useDummySubmit";

/**
 * The free inspection booking, on the cool tint band. From 1024px up a white form card on the left and a navy card on
 * the right ("What happens next": icon rows and a note). A short form, two fields in a row (one column on phones):
 * name and phone, the service and the preferred date, then the "Confirm Booking" button. After the dummy sending the form clears itself and the
 * thank-you card shows above it. Phones and tablets: the form, then the side card.
 */
export const BookingForm = ({ data }: { data?: BookingData }) => {
  const id = useId();
  const form = useDummySubmit();

  if (!data) return null;
  const f = data.fields;

  const input = (key: keyof BookingData["fields"], type: string, autoComplete?: string, required = true) => (
    <div className="min-w-0">
      <label htmlFor={`${id}-${key}`} className={fieldLabel}>
        {f[key].label}
      </label>
      <input id={`${id}-${key}`} name={key} type={type} required={required} autoComplete={autoComplete} placeholder={f[key].placeholder} className={fieldClass} />
    </div>
  );

  const select = (name: string, label: string, options: string[]) => (
    <div className="min-w-0">
      <label htmlFor={`${id}-${name}`} className={fieldLabel}>
        {label}
      </label>
      <div className="relative">
        <select id={`${id}-${name}`} name={name} required defaultValue="" className={`${fieldClass} appearance-none pr-10 lg:pr-[4rem]`}>
          <option value="" disabled>
            {label}
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <Icon name="PiCaretDownBold" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)] lg:right-[1.6rem] lg:size-[1.4rem]" />
      </div>
    </div>
  );

  return (
    <section className={`bg-[var(--color-bg-tint)] ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_52rem] lg:gap-[4rem]`}>
        <div data-reveal className="min-w-0 rounded-sm bg-[var(--color-bg-card)] p-5 sm:p-8 lg:p-[3.2rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          {form.showMessage && (
            <FormSuccess
              name={form.name}
              title={data.successTitle}
              message={data.success}
              leaving={form.status === "leaving"}
              visibleFor={form.visibleFor}
              onClose={form.dismiss}
              closeLabel={data.closeLabel}
              className="mt-6 lg:mt-[3rem]"
            />
          )}

          <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-[4rem] lg:gap-[2rem]">
            {input("name", "text", "name")}
            {input("phone", "tel", "tel")}
            {select("service", data.serviceLabel, data.serviceOptions)}
            {input("date", "date")}
            <div className="sm:col-span-2">
              <button type="submit" disabled={form.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
                {form.sending && <Spinner className="size-4 lg:size-[1.6rem]" />}
                {form.sending ? data.sending : data.button}
                {!form.sending && <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />}
              </button>
            </div>
          </form>
        </div>

        <aside data-reveal className="h-fit rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:sticky lg:top-[12rem] lg:p-[3.2rem]">
          <p className="font-display text-[1.3rem] font-semibold text-[var(--color-chalk)] lg:text-[1.9rem]">{data.side.title}</p>
          <ol className="mt-6 space-y-5 lg:mt-[3.2rem] lg:space-y-[2.8rem]">
            {data.side.items.map((item, index) => (
              <li key={item.id} className="flex gap-4 lg:gap-[1.8rem]">
                <span className="relative grid size-11 shrink-0 place-items-center rounded-sm bg-[var(--color-ink-card)] text-[var(--color-brand)] lg:size-[4.8rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[2.4rem]" />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-sm bg-[var(--color-brand)] font-sans text-[0.65rem] font-bold text-[var(--color-ink)] lg:size-[2.2rem] lg:text-[1rem]">{index + 1}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.6rem]">{item.title}</span>
                  <span className="mt-1 block font-sans text-[0.88rem] leading-[1.65] text-[var(--color-chalk-70)] lg:mt-[0.6rem] lg:text-[1.2rem] lg:leading-[1.95rem]">{item.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-7 flex gap-3 rounded-sm bg-[var(--color-brand-12)] p-4 font-sans text-[0.85rem] leading-snug text-[var(--color-brand-light)] lg:mt-[3.6rem] lg:gap-[1.2rem] lg:p-[2rem] lg:text-[1.2rem]">
            <Icon name="PiShieldCheck" className="size-5 shrink-0 lg:size-[2rem]" />
            {data.side.note}
          </p>
        </aside>
      </div>
    </section>
  );
};
