"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  label: string;
};

/**
 * Below 1024px a row of cards that is swiped sideways, one card a screen on phones and two on tablets (each child sets
 * its own width), with dots under it for the pages; from 1024px up the list keeps the grid it is given in `className`.
 */
export const SwipeList = ({ children, className = "", label }: Props) => {
  const ref = useRef<HTMLUListElement>(null);
  const [pages, setPages] = useState(1);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const measure = () => {
      const card = list.firstElementChild as HTMLElement | null;
      const perView = card ? Math.max(1, Math.round(list.clientWidth / card.offsetWidth)) : 1;
      const count = list.scrollWidth > list.clientWidth + 1 ? Math.ceil(list.children.length / perView) : 1;
      setPages(count);
      const max = list.scrollWidth - list.clientWidth;
      setActive(max > 0 ? Math.round((list.scrollLeft / max) * (count - 1)) : 0);
    };
    measure();
    list.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      list.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const goTo = (page: number) => {
    const list = ref.current;
    if (!list) return;
    list.scrollTo({ left: (page / Math.max(1, pages - 1)) * (list.scrollWidth - list.clientWidth), behavior: "smooth" });
  };

  return (
    <>
      <ul
        ref={ref}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:grid lg:snap-none lg:overflow-visible [&::-webkit-scrollbar]:hidden ${className}`}
      >
        {children}
      </ul>
      {pages > 1 && (
        <div aria-label={label} className="mt-5 flex justify-center gap-2 lg:hidden">
          {Array.from({ length: pages }, (_, page) => (
            <button
              key={page}
              type="button"
              onClick={() => goTo(page)}
              aria-label={`${page + 1} / ${pages}`}
              aria-current={page === active ? "true" : undefined}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${page === active ? "w-6 bg-[var(--color-brand)]" : "w-2 bg-[var(--color-border-strong)]"}`}
            />
          ))}
        </div>
      )}
    </>
  );
};
