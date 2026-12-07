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
