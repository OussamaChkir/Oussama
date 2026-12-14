"use client";

import { useRef, type ReactNode } from "react";
import { EASE_OUT, MQ, SplitText, gsap, useGSAP } from "@/lib/gsap";

/**
 * Intro timeline for the hero, timed from the reference video:
 * letters of the name blur in left to right (~0.06s apart, ~1s each),
 * then labels, message and buttons fade up.
 */
export function HeroMotion({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        const split = SplitText.create(el.querySelectorAll("[data-split]"), {
          type: "chars",
          charsClass: "inline-block",
          aria: "none", // the h1 carries an aria-label with the full name
        });
        const tl = gsap.timeline({ delay: 0.15 });
        tl.set(el, { opacity: 1, animation: "none" })
          .from(split.chars, {
            opacity: 0,
            xPercent: 55,
            filter: "blur(18px)",
            duration: 1.05,
            ease: EASE_OUT,
            stagger: 0.06,
            onComplete: () => gsap.set(split.chars, { clearProps: "filter" }),
          })
          .from(
            el.querySelectorAll("[data-fade]"),
            { opacity: 0, y: 16, duration: 0.9, ease: EASE_OUT, stagger: 0.08 },
            "-=0.75",
          );

        // Name drifts up and fades a little as the hero scrolls away.
        gsap.to(el.querySelector("[data-name]"), {
          yPercent: -30,
          opacity: 0.2,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        });

        return () => split.revert();
      });

      // Reduced motion: make sure the content is visible right away.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { opacity: 1, animation: "none" });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-reveal="hero" className={className}>
      {children}
    </div>
  );
}
