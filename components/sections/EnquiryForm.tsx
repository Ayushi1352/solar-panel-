"use client";

import { useId } from "react";
import type { EnquiryFormData } from "@/types/templates.types";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";
import { fieldClass, fieldLabel } from "@/components/ui/formStyles";
import { useDummySubmit } from "@/components/ui/useDummySubmit";

/**
 * The contact form: name and e-mail side by side, phone and service side by side (one column on phones), a three-line
 * message, and the amber "Send message" pill. It is a dummy: it shows a sending state, clears itself and shows the
 * thank-you card above the fields, which closes itself after a few seconds.
 */
export const EnquiryForm = ({ data }: { data?: EnquiryFormData }) => {
  const id = useId();
  const form = useDummySubmit();
  if (!data) return null;
  const f = data.fields;

  return (
    <div>
      {form.showMessage && (
        <FormSuccess
          name={form.name}
          title={data.successTitle}
          message={data.success}
          leaving={form.status === "leaving"}
          visibleFor={form.visibleFor}
          onClose={form.dismiss}
          closeLabel={data.closeLabel}
          className="mb-5 lg:mb-[2.4rem]"
        />
      )}
      <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput} className="grid gap-4 sm:grid-cols-2 lg:gap-x-[2rem] lg:gap-y-[1.6rem]">
        <div className="min-w-0">
          <label htmlFor={`${id}-name`} className={fieldLabel}>
            {f.name.label}
          </label>
          <input id={`${id}-name`} name="name" type="text" required autoComplete="name" placeholder={f.name.placeholder} className={fieldClass} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-email`} className={fieldLabel}>
            {f.email.label}
          </label>
          <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder={f.email.placeholder} className={fieldClass} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-phone`} className={fieldLabel}>
            {f.phone.label}
          </label>
          <input id={`${id}-phone`} name="phone" type="tel" required autoComplete="tel" placeholder={f.phone.placeholder} className={fieldClass} />
        </div>
        <div className="min-w-0">
          <label htmlFor={`${id}-service`} className={fieldLabel}>
            {f.service.label}
          </label>
          <div className="relative">
            <select id={`${id}-service`} name="service" required defaultValue="" className={`${fieldClass} appearance-none pr-10 lg:pr-[4rem]`}>
              <option value="" disabled>
                {f.service.placeholder}
              </option>
              {data.serviceOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <Icon name="PiCaretDownBold" className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-text-muted)] lg:right-[1.6rem] lg:size-[1.4rem]" />
          </div>
        </div>
        <div className="min-w-0 sm:col-span-2">
          <label htmlFor={`${id}-message`} className={fieldLabel}>
            {f.message.label}
          </label>
          <textarea id={`${id}-message`} name="message" rows={3} required placeholder={f.message.placeholder} className={`${fieldClass} resize-y`} />
        </div>
        <div className="sm:col-span-2">
          <button type="submit" disabled={form.sending} className={`${buttonClass} ${buttonSize} w-full rounded-sm sm:w-auto`}>
            {form.sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : null}
            {form.sending ? data.sending : data.button}
            {!form.sending && <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} />}
          </button>
        </div>
      </form>
    </div>
  );
};
