/*
  Sizes from 1024px up are in rem on a 1920px canvas
  (the root font is 100vw / 124 there, at most 15.5px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled). Phones and tablets use a 16px root font and their own sizes.
*/

/** The side gutters of every section, the same as the header's, so content lines up with the logo and the button: 16px on phones, 24px / 40px on tablets, 6rem from 1024px up */
export const container = "px-4 sm:px-6 md:px-10 lg:px-[6rem]";

/** The space above and below every section (--section-gap is set on the page frame in the layout) */
export const sectionSpace = "py-[var(--section-gap)]";

/** Sections are reached by links under the fixed header, so they stop just below it */
export const scrollMargin = "scroll-mt-20 lg:scroll-mt-[8rem]";
