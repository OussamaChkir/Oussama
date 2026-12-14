"use client";

import { useRef, type ReactNode } from "react";
import { EASE_OUT, MQ, SplitText, gsap, useGSAP, whenNear } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  className?: string;
  /** Also fade each line from grey to white while scrolling (the "Artist Statement" effect). */
  scrub?: boolean;
}

/**
 * Lines slide up from behind a mask, then (optionally) brighten from grey to
 * white as they cross the viewport. Re-splits when the width changes.
 * Lines keep whole words, so screen readers read the paragraph normally.
 */
export function LinesReveal({ children, className = "", scrub = true }: Props) {
  const ref = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        return whenNear(el, () => {
          let ctx: gsap.Context | null = null;
          let revealed = false;

          const split = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            aria: "none",
            autoSplit: true,
            onSplit(self) {
              ctx?.revert();
              self.masks.forEach((m) => m.classList.add("split-line-mask"));
              ctx = gsap.context(() => {
                if (!revealed) {
                  gsap.from(self.lines, {
                    yPercent: 105,
                    duration: 1.2,
                    ease: EASE_OUT,
                    stagger: 0.09,
                    scrollTrigger: {
                      trigger: el,
                      start: "top 85%",
                      once: true,
                      onEnter: () => {
                        revealed = true;
                      },
                    },
                  });
                }
                if (scrub) {
                  // Never dimmer than 0.5, so the text keeps enough contrast at every step.
                  self.lines.forEach((line) => {
                    gsap.fromTo(
                      line,
                      { opacity: 0.5 },
                      {
                        opacity: 1,
                        ease: "none",
                        scrollTrigger: { trigger: line, start: "top 90%", end: "top 55%", scrub: true },
                      },
                    );
                  });
                }
              });
            },
          });

          return () => {
            ctx?.revert();
            split.revert();
          };
        });
      });
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
