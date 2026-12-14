"use client";

import { useRef, type ReactNode } from "react";
import { EASE_OUT, MQ, ScrollTrigger, gsap, useGSAP, whenNear } from "@/lib/gsap";

/**
 * Children marked data-parallax="<percent>" drift vertically while scrolling.
 * The whole block also scales up slightly as it enters, like the cover art in the reference.
 * Simplified on small screens: no drift, just the entrance. A block that is
 * already on screen when it is set up (top of a case study) skips the entrance.
 */
export function Parallax({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        return whenNear(el, () => {
          if (el.getBoundingClientRect().top < window.innerHeight * 0.88) return;
          gsap.set(el, { opacity: 0, y: 60, scale: 0.94 });
          ScrollTrigger.create({
            trigger: el,
            start: "top 88%",
            once: true,
            onEnter: () => gsap.to(el, { opacity: 1, y: 0, scale: 1, duration: 1.4, ease: EASE_OUT }),
          });
        });
      });
      mm.add(MQ.desktopMotion, () => {
        const el = ref.current;
        if (!el) return;
        return whenNear(el, () => {
          gsap.utils.toArray<HTMLElement>("[data-parallax]", el).forEach((node) => {
            const amount = Number(node.dataset.parallax) || 0;
            gsap.fromTo(
              node,
              { yPercent: amount },
              {
                yPercent: -amount,
                ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
