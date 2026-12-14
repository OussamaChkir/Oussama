"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import type { Dictionary } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { scrollToHash } from "@/lib/lenis";
import { LangSwitch } from "./LangSwitch";

interface Props {
  lang: Locale;
  nav: Dictionary["nav"];
  cta: Dictionary["cta"];
  a11y: Dictionary["a11y"];
  email: string;
  linkedin: string;
  isHome: boolean;
  onClose: (restoreFocus?: boolean) => void;
}

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Full-screen menu. Not shown in the reference video, so it reuses the same language:
 * black field, huge type, per-item blur reveal.
 */
export function Menu({ lang, nav, cta, a11y, email, linkedin, isHome, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      // Keep focus inside the dialog.
      if (e.key === "Tab" && panel.current) {
        const items = panel.current.querySelectorAll<HTMLElement>("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (!isHome) {
      onClose(false);
      return; // normal navigation to /lang#hash
    }
    e.preventDefault();
    onClose(false);
    requestAnimationFrame(() => scrollToHash(hash));
  };

  return (
    <motion.div
      ref={panel}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label={nav.menu}
      className="fixed inset-0 z-[60] flex flex-col bg-ink"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.8, ease }}
      data-lenis-prevent
    >
      <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center px-gutter md:h-[72px]">
        <LangSwitch lang={lang} label={a11y.switchLanguage} />
        <button
          ref={closeButton}
          type="button"
          onClick={() => onClose()}
          aria-label={a11y.closeMenu}
          className="label flex min-h-11 min-w-11 items-center justify-center text-paper"
        >
          {nav.close}
        </button>
        <div className="flex justify-end">
          <a href={`/${lang}#contact`} onClick={(e) => go(e, "#contact")} className="pill pill-orange">
            {cta.startProject}
          </a>
        </div>
      </div>

      <nav aria-label={nav.menu} className="flex flex-1 flex-col justify-center overflow-y-auto px-gutter py-8">
        <ul className="flex flex-col">
          {nav.links.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: 60, filter: "blur(14px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.06 }}
              className="border-b border-line"
            >
              <a
                href={`/${lang}${link.href}`}
                onClick={(e) => go(e, link.href)}
                className="group flex items-baseline justify-between gap-6 py-2 text-[clamp(2.25rem,7.5vw,6.5rem)] font-bold leading-[1.02] tracking-[-0.03em] wdth-condensed"
              >
                <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-4">
                  {link.label}
                </span>
                <span className="label text-mute tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="flex flex-wrap items-center justify-between gap-4 px-gutter pb-gutter pt-4"
      >
        <a href={`mailto:${email}`} className="link-line text-sm text-paper">
          {email}
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="link-line text-sm text-paper">
          LinkedIn <span className="sr-only">({a11y.externalLink})</span>
        </a>
      </motion.div>
    </motion.div>
  );
}
