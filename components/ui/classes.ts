/*
  Sizes from 1024px up are in rem on a 1920px canvas
  (the root font is 100vw / 124 there, at most 15.5px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled). Phones and tablets use a 16px root font and their own sizes.
*/

/**
  The content box of every section: at most 1920px wide and centred, so on wider screens or when the browser is zoomed
  out the section background still fills the screen while the content stays where it is. Its side gutters are the same
  as the header's, so content lines up with the logo and the button: 16px on phones, 24px / 40px on tablets, 6rem from 1024px up.
*/
export const container = "mx-auto max-w-[124rem] px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** The space above and below every section (--section-gap is set on the page frame in the layout) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Sections are reached by links under the fixed header, so they stop just below it */
export const scrollMargin = "scroll-mt-20 lg:scroll-mt-[8rem]";

/** The small label above a form field */
export const fieldLabel = "mb-2 block font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:mb-[0.8rem] lg:text-[1.15rem]";

/** Text fields, lists and the message box on light cards: white, a thin border, a blue border when in focus */
export const fieldClass =
  "block w-full min-w-0 rounded-sm border border-[var(--color-border)] bg-[var(--color-bg-main)] px-4 py-3 font-sans text-[0.95rem] text-[var(--color-text)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-brand)] focus:bg-[var(--color-white)] lg:border-[0.0625rem] lg:px-[1.6rem] lg:py-[1.2rem] lg:text-[1.2rem]";

/** The same field on navy (the newsletter): a frosted field with ice text */
export const darkFieldClass =
  "block w-full min-w-0 rounded-full border border-[var(--color-chalk-12)] bg-[var(--color-chalk-6)] px-5 py-3 font-sans text-[0.95rem] text-[var(--color-chalk)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-chalk-50)] focus:border-[var(--color-brand)] lg:border-[0.0625rem] lg:px-[2rem] lg:py-[1.3rem] lg:text-[1.2rem]";

/** Shared shape of the buttons (8px corners): height, padding and text size on phones, tablets and from 1024px up */
export const buttonSize = "h-11 gap-2.5 rounded-sm px-5 text-[0.9rem] lg:h-[4rem] lg:gap-[0.8rem] lg:px-[2.2rem] lg:text-[1.1rem]";

/** Blue button with white text (the main action): a deeper blue on hover */
export const buttonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-brand)] font-sans font-medium text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-brand-deep)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on dark blue: a faint light outline, filled white with dark text on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-chalk-30)] font-sans font-medium text-[var(--color-chalk)] transition-colors duration-200 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-ink)]";

/** Dark blue button on white: turns blue on hover */
export const darkButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap bg-[var(--color-ink)] font-sans font-medium text-[var(--color-white)] transition-colors duration-200 hover:bg-[var(--color-brand)] disabled:cursor-wait disabled:opacity-80";

/** Outlined button on white: a soft outline, blue outline and text on hover */
export const lightOutlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-border-strong)] bg-[var(--color-white)] font-sans font-medium text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-brand)] hover:text-[var(--color-brand-deep)]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-200 group-hover:translate-x-1";
