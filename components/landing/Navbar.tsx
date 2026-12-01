"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import CraftLogo from "@/components/CraftLogo";
import { BRAND } from "@/lib/brand";
import { nav, ROUTES } from "@/lib/landingContent";

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-landing-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-landing-cream";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  // Escape closes; Tab is trapped inside the header (toggle + panel) while the menu is open.
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel || !toggleRef.current) return;
      const items = [toggleRef.current, ...Array.from(panel.querySelectorAll<HTMLElement>("a, button"))];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const solid = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-200 ${
        solid ? "bg-landing-white/90 shadow-[0_8px_24px_-16px_rgba(42,26,16,0.35)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link href="#top" className={`flex shrink-0 items-center gap-2.5 rounded-full ${focusRing}`} aria-label={`${BRAND.name} ${nav.homeLabel}`}>
          <CraftLogo size="sm" showText={false} />
          <span className="font-display text-lg font-bold text-landing-ink md:text-xl">{BRAND.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm font-semibold text-landing-ink transition-colors duration-200 hover:bg-landing-line/70 hover:text-landing-clay ${focusRing}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href={ROUTES.login} className={`rounded-full px-4 py-2 text-sm font-semibold text-landing-ink hover:text-landing-clay ${focusRing}`}>
            {nav.login}
          </Link>
          <Link
            href={ROUTES.artisanSignup}
            className={`rounded-full bg-landing-saffron px-5 py-2.5 text-sm font-bold text-landing-white transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-landing-clay ${focusRing}`}
          >
            {nav.artisanCta}
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-landing-ink hover:bg-landing-line/70 lg:hidden ${focusRing}`}
          aria-expanded={open}
          aria-controls="landing-mobile-menu"
          aria-label={open ? nav.closeMenu : nav.openMenu}
          onClick={() => (open ? close() : setOpen(true))}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </nav>

      <div
        id="landing-mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="border-t border-landing-line bg-landing-white/95 backdrop-blur-md lg:hidden"
      >
        <div className="lp-fade-in mx-auto max-w-7xl px-5 pb-6 pt-2 md:px-8">
          <ul className="flex flex-col">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => close(false)}
                  className={`block rounded-xl px-3 py-3 text-base font-semibold text-landing-ink hover:bg-landing-line/60 ${focusRing}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Link
              href={ROUTES.login}
              onClick={() => close(false)}
              className={`rounded-full border border-landing-line px-4 py-3 text-center text-sm font-bold text-landing-ink ${focusRing}`}
            >
              {nav.login}
            </Link>
            <Link
              href={ROUTES.artisanSignup}
              onClick={() => close(false)}
              className={`rounded-full bg-landing-saffron px-4 py-3 text-center text-sm font-bold text-landing-white hover:bg-landing-clay ${focusRing}`}
            >
              {nav.artisanCta}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
