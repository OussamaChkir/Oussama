"use client";

import type Lenis from "lenis";

/** Shared Lenis instance so the menu and links can scroll smoothly. Null when smooth scroll is off. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

export function getLenis(): Lenis | null {
  return instance;
}

/** Smoothly scrolls to "#id" when possible, otherwise jumps. Returns false if the target is not on this page. */
export function scrollToHash(hash: string): boolean {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return false;
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { force: true, duration: 1.4 });
  } else {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  history.replaceState(null, "", hash);
  // Move keyboard focus to the section for screen reader and keyboard users.
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  return true;
}
