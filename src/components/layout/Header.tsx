"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { getLenis, scrollToHash } from "@/lib/lenis";
import { LocalClock } from "./LocalClock";
import { LangSwitch } from "./LangSwitch";
import { Menu } from "./Menu";

interface Props {
  lang: Locale;
  nav: Dictionary["nav"];
  cta: Dictionary["cta"];
  a11y: Dictionary["a11y"];
  email: string;
  linkedin: string;
}

/** Equalizer icon from the reference, drawn in CSS. The bars move gently on hover. */
function Bars() {
  return (
    <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
      {[0.45, 0.8, 0.55, 1, 0.65, 0.4].map((h, i) => (
        <span
          key={i}
          className="w-[2px] origin-bottom rounded-full bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-y-[0.35] group-hover:[transition-delay:var(--d)]"
          style={{ height: `${h * 100}%`, ["--d" as string]: `${i * 40}ms` }}
        />
      ))}
    </span>
  );
}

export function Header({ lang, nav, cta, a11y, email, linkedin }: Props) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const isHome = pathname === `/${lang}`;
  const { scrollY } = useScroll();

  // Hide on scroll down, show on scroll up (the reference header simply scrolls away).
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 160 && y > prev);
  });

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  const closeMenu = (restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButton.current?.focus());
  };

  const onCtaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome && scrollToHash("#contact")) e.preventDefault();
  };

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -bottom-6 bg-gradient-to-b from-ink/85 to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="relative grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-3 px-gutter md:h-[72px]">
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <LocalClock label={nav.localTime} />
            </div>
            <LangSwitch lang={lang} label={a11y.switchLanguage} className="inline-flex sm:hidden" />
          </div>

          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={a11y.openMenu}
            className="group flex min-h-11 min-w-11 flex-col items-center justify-center gap-1 text-paper"
          >
            <Bars />
            <span className="label leading-none">{nav.menu}</span>
          </button>

          <div className="flex items-center justify-end gap-3">
            <LangSwitch lang={lang} label={a11y.switchLanguage} className="hidden sm:inline-flex" />
            <a href={`/${lang}#contact`} onClick={onCtaClick} className="pill pill-light max-sm:min-h-9 max-sm:px-3 max-sm:text-[13px]">
              {cta.startProject}
            </a>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <Menu
            key="menu"
            lang={lang}
            nav={nav}
            cta={cta}
            a11y={a11y}
            email={email}
            linkedin={linkedin}
            isHome={isHome}
            onClose={closeMenu}
          />
        )}
      </AnimatePresence>
    </>
  );
}
