"use client";

import { useRef, type ReactNode } from "react";
import { EASE_OUT, MQ, ScrollTrigger, SplitText, gsap, useGSAP, whenNear } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  /** Headings only: SplitText labels the heading with its full text for screen readers. */
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  id?: string;
  /** Seconds between letters. */
  stagger?: number;
  /**
   * For a title at the top of the page: hidden by CSS before JS runs (like the hero,
   * with the same 4s safety net) and revealed on load instead of on scroll.
   */
  intro?: boolean;
}

/**
 * Letter-by-letter reveal with a motion-blur trail, like "GRIDLOCK" and
 * "SPRING / SUMMER TOUR '26" in the reference. Each letter starts blurred,
 * transparent and pushed right, then snaps into place.
 * Text stays fully readable when motion is reduced or JS is off. The split
 * happens only when the title gets close to the viewport.
 */
export function BlurTitle({ children, as: Tag = "h2", className = "", id, stagger = 0.045, intro = false }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        const setup = () => {
          // aria "auto": the heading gets an aria-label, the letters are hidden from screen readers.
          const split = SplitText.create(el, { type: "chars,words", charsClass: "inline-block", aria: "auto" });
          const reveal = () =>
            gsap.to(split.chars, {
              opacity: 1,
              xPercent: 0,
              filter: "blur(0px)",
              duration: 1.1,
              ease: EASE_OUT,
              stagger,
              onComplete: () => gsap.set(split.chars, { clearProps: "filter" }),
            });
          gsap.set(split.chars, { opacity: 0, xPercent: 70, filter: "blur(16px)" });
          if (intro) {
            gsap.set(el, { opacity: 1, animation: "none" });
            gsap.delayedCall(0.15, reveal);
          } else {
            ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: reveal });
          }
          return () => split.revert();
        };
        // matchMedia already records what setup() creates, so the intro can run directly.
        return intro ? setup() : whenNear(el, setup);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        if (intro && ref.current) gsap.set(ref.current, { opacity: 1, animation: "none" });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-reveal={intro ? "hero" : undefined}>
      {children}
    </Tag>
  );
}
