"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { EASE_OUT, MQ, ScrollTrigger, gsap, useGSAP, whenNear } from "@/lib/gsap";

interface Props {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** CSS selector for the items to stagger. */
  selector?: string;
  id?: string;
}

/**
 * Items fade and rise one after another as they enter the viewport,
 * like the tracklist and tour-date rows in the reference.
 * Set up lazily; items already on screen at that moment are left as they are.
 */
export function Rows({ children, as: Tag = "div", className = "", selector = "[data-row]", id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const el = ref.current;
        if (!el) return;
        return whenNear(el, () => {
          const fold = window.innerHeight * 0.92;
          const items = gsap.utils
            .toArray<HTMLElement>(selector, el)
            .filter((item) => item.getBoundingClientRect().top > fold);
          if (!items.length) return;
          gsap.set(items, { opacity: 0, y: 28 });
          ScrollTrigger.batch(items, {
            start: "top 92%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: EASE_OUT, stagger: 0.07, overwrite: true }),
          });
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
