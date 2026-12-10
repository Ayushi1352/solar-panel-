"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { HeaderData, CompanyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/classes";
import { isCurrent } from "@/components/ui/links";

type Props = {
  data?: HeaderData;
  company: CompanyData;
};

/**
 * Fixed over the top of every page. From 1024px up a slim navy bar runs above it with the phone, the e-mail, the
 * hours and, on the right, the red "24/7 Emergency" link; it folds away once the page scrolls. The main bar is white with
 * a rule under it (the rule turns navy once the page scrolls). Logo on the left, the links in the middle (the
 * current page navy with a blue bar under it, the bar also slides in on hover) and the blue "Book Inspection"
 * button on the right.
 * Phones and tablets get a square menu button that slides in a navy drawer from the right: the links compact so all of
 * them fit without scrolling, the button and the emergency line at its foot.
 */
export const Header = ({ data, company }: Props) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* the slim bar above the menu, from 1024px up; it folds away on scroll */}
      <div
        className={`hidden overflow-hidden bg-[var(--color-ink-deep)] transition-[max-height,opacity] duration-300 lg:block ${scrolled ? "max-h-0 opacity-0" : "max-h-[4rem] opacity-100"}`}
      >
        <div className="flex h-[4rem] items-center gap-[3.2rem] px-[max(6rem,calc((100%-112rem)/2))] font-sans text-[1.1rem] text-[var(--color-chalk-70)]">
          {data.topBar.items.map((item) => {
            const content = (
              <>
                <Icon name={item.icon} className="size-[1.4rem] text-[var(--color-brand)]" />
                {item.text}
              </>
            );
            return item.url ? (
              <a key={item.id} href={item.url} className="flex items-center gap-[0.7rem] transition-colors hover:text-[var(--color-chalk)]">
                {content}
              </a>
            ) : (
              <span key={item.id} className="flex items-center gap-[0.7rem]">
                {content}
              </span>
            );
          })}
          <Link href={data.topBar.emergencyUrl} className="ml-auto flex items-center gap-[0.8rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]">
            <Icon name={data.topBar.emergencyIcon} className="size-[1.4rem] text-[var(--color-alert)]" />
            {data.topBar.emergencyText}
          </Link>
        </div>
      </div>

      <div
        className={`flex items-center gap-4 border-b px-4 transition-[height,background-color,box-shadow,border-color] duration-300 sm:px-6 md:px-10 lg:gap-[3rem] lg:border-b-[0.0625rem] lg:px-[max(6rem,calc((100%-112rem)/2))] ${
          scrolled
            ? "h-16 border-[var(--color-ink)] bg-[var(--color-bg-main)] lg:h-[7rem]"
            : "h-[4.5rem] border-[var(--color-border-strong)] bg-[var(--color-bg-main)] lg:h-[8.4rem]"
        }`}
      >
        <Link href={data.logoUrl} onClick={close} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-85">
          <Logo company={company} tone="dark" className="text-[0.9rem] lg:text-[1.4rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-[0.4rem]">
            {data.navLinks.map((link) => {
              const current = isCurrent(link.url, pathname);
              return (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    aria-current={current && link.url === pathname ? "page" : undefined}
                    className={`relative flex items-center gap-[0.5rem] whitespace-nowrap px-[1.4rem] py-[1.2rem] font-sans text-[1.4rem] font-medium leading-none transition-colors duration-300 after:absolute after:inset-x-[1.4rem] after:-bottom-[0.2rem] after:h-[0.3rem] after:origin-left after:bg-[var(--color-brand)] after:transition-transform after:duration-300 ${
                      current
                        ? "text-[var(--color-ink)] after:scale-x-100"
                        : "text-[var(--color-text-soft)] after:scale-x-0 hover:text-[var(--color-ink)] hover:after:scale-x-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <Link
            href={data.buttonUrl}
            aria-current={pathname === data.buttonUrl ? "page" : undefined}
            className={`${buttonClass} h-11 gap-2 rounded-sm px-5 text-[0.9rem] max-sm:hidden lg:h-[4.6rem] lg:gap-[0.7rem] lg:px-[2.4rem] lg:text-[1.15rem]`}
          >
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={data.openMenuLabel}
            className="grid size-11 place-items-center rounded-sm border border-[var(--color-ink)] text-[var(--color-ink)] transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--color-chalk)] lg:hidden"
          >
            <Icon name="PiListBold" className="size-5" />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 bg-[var(--color-overlay)] transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a navy drawer from the right, the full height of the screen */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`fixed inset-y-0 right-0 flex w-[min(24rem,90vw)] flex-col bg-[var(--color-ink)] transition-[transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[4.5rem] shrink-0 items-center justify-between gap-3 border-b border-[var(--color-ink-line)] px-5">
          <Logo company={company} className="min-w-0 text-[0.8rem]" />
          <button
            type="button"
            onClick={close}
            aria-label={data.closeMenuLabel}
            className="grid size-11 shrink-0 place-items-center rounded-sm border border-[var(--color-chalk-30)] text-[var(--color-chalk)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)]"
          >
            <Icon name="PiXBold" className="size-5" />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
          {data.navLinks.map((link) => (
            <li key={link.id} className="border-b border-[var(--color-ink-line)]">
              <Link
                href={link.url}
                onClick={close}
                aria-current={pathname === link.url ? "page" : undefined}
                className={`group flex items-baseline gap-3 py-2.5 font-display text-[1.05rem] font-semibold transition-colors ${
                  isCurrent(link.url, pathname) ? "text-[var(--color-brand)]" : "text-[var(--color-chalk)] hover:text-[var(--color-brand-light)]"
                }`}
              >
                {link.label}
                <Icon name="PiArrowUpRightBold" className="ml-auto size-4 self-center text-[var(--color-brand)] transition-transform group-hover:rotate-45" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="shrink-0 space-y-2.5 border-t border-[var(--color-ink-line)] p-4">
          <Link href={data.buttonUrl} onClick={close} className={`${buttonClass} h-11 w-full gap-2 rounded-sm text-[0.95rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-5`} />
          </Link>
          <Link
            href={data.topBar.emergencyUrl}
            onClick={close}
            className="flex items-center justify-center gap-2 font-sans text-[0.9rem] font-semibold text-[var(--color-chalk)] transition-colors hover:text-[var(--color-brand-light)]"
          >
            <span className="size-2 rounded-full bg-[var(--color-alert)]" />
            {data.topBar.emergencyText}
          </Link>
        </div>
      </nav>
    </header>
  );
};
