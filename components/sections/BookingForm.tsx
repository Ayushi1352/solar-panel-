"use client";

import { useId, useRef, useState } from "react";
import type { BookingData } from "@/types/templates.types";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, lightOutlineButtonClass } from "@/components/ui/buttonStyles";
import { fieldClass, fieldLabel } from "@/components/ui/formStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { fill } from "@/components/ui/text";
import { useDummySubmit } from "@/components/ui/useDummySubmit";

/**
 * The free inspection booking, on the cool tint band. From 1024px up a white form card on the left and a navy card on
 * the right ("What happens next": icon rows and a note). The form runs in three steps, shown as a row of numbered
 * circles joined by a line (done steps green with a check, the current one amber):
 * 1. the kind of system as selectable cards (icon, name, line of text), its size and the service as lists;
 * 2. name, phone, e-mail and the site address;
 * 3. a preferred date and time slot, and notes.
 * "Back" and "Next" move between the steps (Next checks the current step's fields first); the last step sends it.
 * All three steps stay in one form, the hidden ones only hidden, so nothing typed is lost. After the dummy sending the
 * form starts again at step 1 and the thank-you card shows above it. Phones and tablets: the form, then the side card.
 */
export const BookingForm = ({ data }: { data?: BookingData }) => {
  const id = useId();
  const form = useDummySubmit();
  const [step, setStep] = useState(0);
  const [round, setRound] = useState(form.round);
  const steps = useRef<(HTMLFieldSetElement | null)[]>([]);

  // a new round (the form was sent) starts at step 1 again
  if (round !== form.round) {
    setRound(form.round);
    setStep(0);
  }

  if (!data) return null;
  const f = data.fields;
  const last = data.steps.length - 1;

  /** Shows the browser's own messages for the current step's empty or wrong fields; moves on only when they are fine */
  const next = () => {
    const fields = steps.current[step]?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select, textarea") ?? [];
    for (const field of fields) if (!field.reportValidity()) return;
    setStep((current) => Math.min(last, current + 1));
  };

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

          <ol className="mt-8 flex items-center lg:mt-[4rem]" aria-label={fill(data.stepLabel, { current: step + 1, total: data.steps.length })}>
            {data.steps.map((item, index) => (
              <li key={item.id} className={`flex items-center ${index < last ? "flex-1" : ""}`} aria-current={index === step ? "step" : undefined}>
                <span className="flex items-center gap-2 lg:gap-[1rem]">
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-sm font-sans text-[0.85rem] font-bold transition-colors lg:size-[4.4rem] lg:text-[1.3rem] ${
                      index < step ? "bg-[var(--color-leaf)] text-[var(--color-white)]" : index === step ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-tint)] text-[var(--color-text-muted)]"
                    }`}
                  >
                    {index < step ? <Icon name="PiCheckBold" className="size-4 lg:size-[1.6rem]" /> : index + 1}
                  </span>
                  <span className={`hidden font-sans text-[0.85rem] font-semibold sm:block lg:text-[1.2rem] ${index === step ? "text-[var(--color-ink)]" : "text-[var(--color-text-muted)]"}`}>{item.label}</span>
                </span>
                {index < last && <span aria-hidden="true" className={`mx-2 h-[2px] flex-1 rounded-full sm:mx-4 lg:mx-[1.6rem] lg:h-[0.2rem] ${index < step ? "bg-[var(--color-leaf)]" : "bg-[var(--color-border)]"}`} />}
              </li>
            ))}
          </ol>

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

          <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="mt-6 lg:mt-[3.2rem]">
            <fieldset ref={(el) => void (steps.current[0] = el)} className={`space-y-5 lg:space-y-[2.4rem] ${step === 0 ? "" : "hidden"}`}>
              <legend className={fieldLabel}>{data.systemLabel}</legend>
              <div className="grid gap-3 sm:grid-cols-3 lg:gap-[1.6rem]">
                {data.systemTypes.map((type, index) => (
                  <label key={type.id} className="group relative block min-w-0">
                    <input type="radio" name="system" value={type.label} required defaultChecked={index === 0} className="peer sr-only" />
                    <span className="block h-full rounded-sm border-2 border-[var(--color-border)] p-4 transition-colors peer-checked:border-[var(--color-brand)] peer-checked:bg-[var(--color-brand-soft)] peer-focus-visible:ring-4 peer-focus-visible:ring-[var(--color-brand-ring)] group-hover:border-[var(--color-border-strong)] lg:border-[0.15rem] lg:p-[2.4rem]">
                      <Icon name={type.icon} className="size-7 text-[var(--color-ink)] lg:size-[3.2rem]" />
                      <span className="mt-3 block font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:mt-[1.6rem] lg:text-[1.55rem]">{type.label}</span>
                      <span className="mt-1 block font-sans text-[0.8rem] leading-snug text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.1rem]">{type.text}</span>
                    </span>
                    <Icon name="PiCheckCircleFill" className="absolute right-3 top-3 size-5 text-[var(--color-brand-deep)] opacity-0 transition-opacity peer-checked:opacity-100 lg:right-[1.6rem] lg:top-[1.6rem] lg:size-[2.2rem]" />
                  </label>
                ))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[2rem]">
                {select("size", data.sizeLabel, data.sizeOptions)}
                {select("service", data.serviceLabel, data.serviceOptions)}
              </div>
            </fieldset>

            <fieldset ref={(el) => void (steps.current[1] = el)} className={`gap-4 sm:grid-cols-2 lg:gap-[2rem] ${step === 1 ? "grid" : "hidden"}`}>
              <legend className="sr-only">{data.steps[1]?.label}</legend>
              {input("name", "text", "name")}
              {input("phone", "tel", "tel")}
              {input("email", "email", "email")}
              {input("address", "text", "street-address")}
            </fieldset>

            <fieldset ref={(el) => void (steps.current[2] = el)} className={`gap-4 sm:grid-cols-2 lg:gap-[2rem] ${step === 2 ? "grid" : "hidden"}`}>
              <legend className="sr-only">{data.steps[2]?.label}</legend>
              {input("date", "date")}
              {select("time", f.time.label, data.timeOptions)}
              <div className="min-w-0 sm:col-span-2">
                <label htmlFor={`${id}-notes`} className={fieldLabel}>
                  {f.notes.label}
                </label>
                <textarea id={`${id}-notes`} name="notes" rows={4} placeholder={f.notes.placeholder} className={`${fieldClass} resize-y`} />
              </div>
            </fieldset>

            <div className="mt-7 flex flex-wrap gap-3 lg:mt-[3.6rem] lg:gap-[1.6rem]">
              {step > 0 && (
                <button type="button" onClick={() => setStep(step - 1)} className={`${lightOutlineButtonClass} ${buttonSize}`}>
                  <Icon name="PiArrowLeftBold" className="size-4 lg:size-[1.4rem]" />
                  {data.backText}
                </button>
              )}
              {step < last ? (
                <button type="button" onClick={next} className={`${buttonClass} ${buttonSize}`}>
                  {data.nextText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />
                </button>
              ) : (
                <button type="submit" disabled={form.sending} className={`${buttonClass} ${buttonSize}`}>
                  {form.sending && <Spinner className="size-4 lg:size-[1.6rem]" />}
                  {form.sending ? data.sending : data.button}
                </button>
              )}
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
