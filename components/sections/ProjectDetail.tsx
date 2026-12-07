import Image from "next/image";
import type { ProjectDetailData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/layout";

/**
 * A case study, on the light page.
 * The wide project photo first, then from 1024px up two columns: on the left the label, the title, the text, the three
 * blocks (challenge, what we did, result) as white cards with an amber icon, the before / after table and the client's
 * words in a navy quote card; on the right a sticky navy info card (client, location, system size, service, duration,
 * each with its icon). The gallery closes the page: three photos in a row (one column on phones).
 * Phones and tablets: the photo, the info card, then the rest in order.
 */
export const ProjectDetail = ({ data }: { data?: ProjectDetailData }) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div data-reveal className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/8] lg:aspect-[160/62]">
          <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width: 1920px) 1600px, 100vw" className="object-cover" />
        </div>

        <div className="mt-10 grid gap-10 lg:mt-[4rem] lg:grid-cols-[1fr_46rem] lg:gap-[6rem]">
          <aside className="min-w-0 lg:order-last">
            <div data-reveal className="rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:sticky lg:top-[12rem] lg:p-[3.2rem]">
              <p className="font-display text-[1.2rem] font-semibold text-[var(--color-chalk)] lg:text-[1.7rem]">{data.infoTitle}</p>
              <dl className="mt-4 lg:mt-[2.4rem]">
                {data.info.map((row) => (
                  <div key={row.id} className="flex items-center gap-4 border-b border-[var(--color-ink-line)] py-3.5 last:border-b-0 lg:gap-[1.6rem] lg:border-b-[0.0625rem] lg:py-[2rem]">
                    <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-[var(--color-ink-card)] text-[var(--color-brand)] lg:size-[4.8rem]">
                      <Icon name={row.icon} className="size-5 lg:size-[2.2rem]" />
                    </span>
                    <div className="min-w-0">
                      <dt className="font-sans text-[0.75rem] text-[var(--color-chalk-50)] lg:text-[1.05rem]">{row.label}</dt>
                      <dd className="font-display text-[1rem] font-semibold text-[var(--color-chalk)] lg:text-[1.5rem]">{row.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <div className="min-w-0">
            <div data-reveal>
              <SectionLabel label={data.label} />
              <h2 className="mt-4 font-display text-[length:clamp(1.5rem,6vw,2.1rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-[var(--color-ink)] lg:mt-[2rem] lg:text-[2.6rem] lg:leading-[1.25]">{data.title}</h2>
              <p className="mt-4 whitespace-pre-line font-sans text-[0.98rem] leading-[1.8] text-[var(--color-text-soft)] lg:mt-[2rem] lg:text-[1.4rem] lg:leading-[2.4rem]">{data.text}</p>
            </div>

            <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-[4rem] lg:gap-[2rem]">
              {data.blocks.map((block) => (
                <li key={block.id} data-reveal className="rounded-sm bg-[var(--color-bg-card)] p-5 lg:p-[3rem]">
                  <span className="grid size-11 place-items-center rounded-sm bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4.8rem]">
                    <Icon name={block.icon} className="size-5 lg:size-[2.4rem]" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:mt-[2rem] lg:text-[1.7rem]">{block.title}</h3>
                  <p className="mt-2 font-sans text-[0.9rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[2rem]">{block.text}</p>
                </li>
              ))}
            </ul>

            <div data-reveal className="relative mt-8 overflow-x-auto rounded-sm bg-[var(--color-bg-card)] lg:mt-[4rem]">
              <p className="px-5 pt-5 font-display text-[1.1rem] font-semibold text-[var(--color-ink)] lg:px-[3.2rem] lg:pt-[3rem] lg:text-[1.8rem]">{data.results.title}</p>
              <table className="mt-3 w-full min-w-[30rem] border-collapse text-left lg:mt-[1.6rem] lg:min-w-0">
                <thead>
                  <tr className="font-sans text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1.02rem]">
                    <th scope="col" className="px-5 py-2 lg:px-[3.2rem] lg:py-[1.2rem]">
                      <span className="sr-only">{data.results.title}</span>
                    </th>
                    <th scope="col" className="px-3 py-2 lg:px-[2rem] lg:py-[1.2rem]">{data.results.beforeLabel}</th>
                    <th scope="col" className="px-3 py-2 lg:px-[2rem] lg:py-[1.2rem]">{data.results.afterLabel}</th>
                    <th scope="col" className="px-5 py-2 lg:px-[3.2rem] lg:py-[1.2rem]">
                      <span className="sr-only">+/−</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.results.items.map((row) => (
                    <tr key={row.id} className="border-t border-[var(--color-border)] font-sans text-[0.88rem] lg:border-t-[0.0625rem] lg:text-[1.25rem]">
                      <th scope="row" className="px-5 py-3.5 font-medium text-[var(--color-text)] lg:px-[3.2rem] lg:py-[2rem]">{row.label}</th>
                      <td className="px-3 py-3.5 text-[var(--color-text-muted)] lg:px-[2rem] lg:py-[2rem]">{row.before}</td>
                      <td className="px-3 py-3.5 font-semibold text-[var(--color-ink)] lg:px-[2rem] lg:py-[2rem]">{row.after}</td>
                      <td className="px-5 py-3.5 text-right lg:px-[3.2rem] lg:py-[2rem]">
                        <span className="rounded-sm bg-[var(--color-leaf-soft)] px-2.5 py-0.5 text-[0.78rem] font-bold text-[var(--color-leaf)] lg:px-[1rem] lg:py-[0.3rem] lg:text-[1.1rem]">{row.change}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure data-reveal className="relative mt-8 overflow-hidden rounded-sm bg-[var(--color-ink)] p-6 sm:p-8 lg:mt-[4rem] lg:p-[3.2rem]">
              <Icon name="PiQuotesFill" className="absolute right-5 top-5 size-12 text-[var(--color-brand-30)] lg:right-[3.6rem] lg:top-[3.6rem] lg:size-[4.8rem]" />
              <blockquote className="relative font-display text-[1.1rem] leading-[1.6] text-[var(--color-chalk)] lg:text-[1.7rem] lg:leading-[1.45]">“{data.quote.text}”</blockquote>
              <figcaption className="mt-5 font-sans text-[0.88rem] lg:mt-[2.4rem] lg:text-[1.25rem]">
                <span className="font-semibold text-[var(--color-brand)]">{data.quote.name}</span>
                <span className="text-[var(--color-chalk-70)]"> · {data.quote.role}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <h2 data-reveal className="mt-14 font-display text-[1.4rem] font-semibold text-[var(--color-ink)] lg:mt-[4rem] lg:text-[2.6rem]">
          {data.galleryTitle}
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3 lg:mt-[3rem] lg:gap-[2.4rem]">
          {data.gallery.map((photo, index) => (
            <li key={photo.id} data-reveal data-reveal-delay={index * 100} className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image src={photo.image} alt={photo.imageAlt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
