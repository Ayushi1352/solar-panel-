/*
  Sizes from 1024px up are in rem on a 1920px canvas (see components/ui/layout.ts).
*/

/** Size of every section title: it grows with the screen on phones and tablets, the canvas size from 1024px up */
export const titleSize = "text-[length:clamp(1.6rem,6.4vw,2.05rem)] leading-[1.25] md:text-[2.25rem] lg:text-[3.2rem] lg:leading-[1.25]";

/** Size of the text under a title */
export const introSize = "text-[1rem] leading-[1.7] lg:text-[1.3rem] lg:leading-[2.2rem]";

/** The small label over a section title: blue capitals with a short blue line before them (light blue on dark blue) */
export const SectionLabel = ({ label, light = false, center = false }: { label: string; light?: boolean; center?: boolean }) => (
  <p
    className={`flex max-w-full items-center gap-2 font-sans text-[0.75rem] font-semibold uppercase leading-tight tracking-[0.12em] lg:gap-[0.8rem] lg:text-[1rem] ${center ? "justify-center" : ""} ${
      light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand-deep)]"
    }`}
  >
    <span aria-hidden="true" className={`h-[2px] w-6 shrink-0 lg:w-[2.4rem] ${light ? "bg-[var(--color-brand-light)]" : "bg-[var(--color-brand)]"}`} />
    <span className="min-w-0">{label}</span>
  </p>
);

type Props = {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
  align?: "left" | "center";
  /** "light" on dark blue, "dark" on white */
  tone?: "light" | "dark";
  /** the heading as the page's main title (the hero), or a section title */
  as?: "h1" | "h2";
  className?: string;
};

/**
 * A section's label, its title (the highlighted words in blue) and the text under it, on the left or centred.
 * Kept compact: the title is a little over 2rem on phones and 3.2rem on the 1920px canvas.
 */
export const SectionHeading = ({ label, title, titleHighlight, text, align = "left", tone = "dark", as: Tag = "h2", className = "" }: Props) => {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div data-reveal className={`${center ? "mx-auto max-w-[42rem] text-center lg:max-w-[76rem]" : "max-w-[42rem] lg:max-w-[72rem]"} ${className}`}>
      <SectionLabel label={label} light={light} center={center} />
      <Tag className={`mt-3 break-words font-display font-semibold tracking-[-0.01em] lg:mt-[1.4rem] ${titleSize} ${light ? "text-[var(--color-chalk)]" : "text-[var(--color-ink)]"}`}>
        {title} <span className={light ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"}>{titleHighlight}</span>
      </Tag>
      {text && (
        <p className={`mt-3 whitespace-pre-line font-sans lg:mt-[1.4rem] ${introSize} ${center ? "mx-auto max-w-[40rem] lg:max-w-[64rem]" : ""} ${light ? "text-[var(--color-chalk-70)]" : "text-[var(--color-text-soft)]"}`}>
          {text}
        </p>
      )}
    </div>
  );
};
