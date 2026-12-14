"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Matches the video: fast start, long soft landing. */
export const EASE_OUT = "expo.out";

/** Conditions used with gsap.matchMedia(). Animations only run when motion is allowed. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktopMotion: "(prefers-reduced-motion: no-preference) and (min-width: 768px) and (pointer: fine)",
} as const;

/**
 * Runs `setup` once the element is within about one screen of the viewport.
 * Splitting text creates many DOM nodes, so doing it lazily keeps the page
 * load light. `setup` runs inside a gsap.context, which the returned cleanup
 * reverts (tweens, ScrollTriggers and splits included).
 */
export function whenNear(el: Element, setup: () => void | (() => void), rootMargin = "100% 0px") {
  let ctx: gsap.Context | null = null;
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      ctx = gsap.context(() => setup());
    },
    { rootMargin },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    ctx?.revert();
  };
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
