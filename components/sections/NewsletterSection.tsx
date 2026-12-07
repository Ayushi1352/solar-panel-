"use client";

import { useId } from "react";
import type { NewsletterData } from "@/types/templates.types";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonClass } from "@/components/ui/buttonStyles";
import { darkFieldClass } from "@/components/ui/formStyles";
import { container, sectionSpace } from "@/components/ui/layout";
import { useDummySubmit } from "@/components/ui/useDummySubmit";

/**
 * The newsletter sign-up as a navy band on the light page, with a faint sun outline in its right corner. From 1024px up
 * the heading on the left and the form on the right: a frosted e-mail field with the amber "Subscribe" pill inside its
 * right end, a small privacy note under it, and the thank-you card in its place once sent.
 * Phones: the heading, the field, then the button full width under it.
 */
export const NewsletterSection = ({ data }: { data?: NewsletterData }) => {
  const id = useId();
  const form = useDummySubmit();
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace} pt-0`}>
      <div className={container}>
        <div data-reveal className="relative isolate grid gap-8 overflow-hidden rounded-sm bg-[var(--color-ink)] p-6 sm:p-10 lg:grid-cols-[1fr_64rem] lg:items-center lg:gap-[6rem] lg:p-[3.2rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} tone="light" className="min-w-0" />
          <div className="min-w-0">
            {form.showMessage ? (
              <FormSuccess
                name=""
                title={data.successTitle}
                message={data.success}
                leaving={form.status === "leaving"}
                visibleFor={form.visibleFor}
                onClose={form.dismiss}
                closeLabel={data.closeLabel}
                className=""
              />
            ) : (
              <form key={form.round} onSubmit={form.onSubmit} onInput={form.onInput}>
                <label htmlFor={id} className="sr-only">
                  {data.emailLabel}
                </label>
                <div className="relative flex flex-col gap-3 sm:block">
                  <input id={id} name="email" type="email" required autoComplete="email" placeholder={data.placeholder} className={`${darkFieldClass} sm:pr-44 lg:pr-[20rem]`} />
                  <button
                    type="submit"
                    disabled={form.sending}
                    className={`${buttonClass} h-12 gap-2 rounded-sm px-6 text-[0.95rem] sm:absolute sm:right-1.5 sm:top-1/2 sm:h-10 sm:-translate-y-1/2 sm:hover:-translate-y-[calc(50%+2px)] lg:right-[0.6rem] lg:h-[4.6rem] lg:px-[2.8rem] lg:text-[1.2rem]`}
                  >
                    {form.sending ? <Spinner className="size-4 lg:size-[1.6rem]" /> : <Icon name="PiPaperPlaneTiltFill" className="size-4 lg:size-[1.6rem]" />}
                    {form.sending ? data.sending : data.buttonText}
                  </button>
                </div>
                <p className="mt-3 flex items-center gap-2 font-sans text-[0.8rem] text-[var(--color-chalk-50)] lg:mt-[1.4rem] lg:gap-[0.8rem] lg:text-[1.1rem]">
                  <Icon name="PiLockSimple" className="size-4 lg:size-[1.4rem]" />
                  {data.note}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
