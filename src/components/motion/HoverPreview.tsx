"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { MQ, gsap, useGSAP } from "@/lib/gsap";

export interface PreviewImage {
  src: string;
  width: number;
  height: number;
}

interface Props {
  children: ReactNode;
  images: PreviewImage[];
  className?: string;
  /** Size of the floating card. Match the images' aspect ratio. */
  cardClassName?: string;
  /** `sizes` for next/image; should match the card width. */
  sizes?: string;
}

/**
 * Wraps a list whose rows carry data-preview="<index>". On hover, an image
 * appears next to the cursor, follows it with lag and blurs with speed,
 * like the tour-date table in the reference. Desktop pointer only.
 */
export function HoverPreview({ children, images, className = "", cardClassName = "h-44 w-60", sizes = "240px" }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktopMotion, () => {
        const el = root.current;
        const c = card.current;
        if (!el || !c) return;
        gsap.set(c, { xPercent: -50, yPercent: -50, autoAlpha: 0, scale: 0.85 });
        const xTo = gsap.quickTo(c, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(c, "y", { duration: 0.6, ease: "power3" });
        let lastX = 0;
        let lastY = 0;
        let blur = 0;

        const tick = () => {
          const x = Number(gsap.getProperty(c, "x"));
          const y = Number(gsap.getProperty(c, "y"));
          const speed = Math.hypot(x - lastX, y - lastY);
          lastX = x;
          lastY = y;
          blur += (Math.min(speed * 0.35, 10) - blur) * 0.2;
          c.style.filter = blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : "";
        };
        gsap.ticker.add(tick);

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          // Sit beside the cursor; switch to its left side when the card would run off the right edge.
          const px = e.clientX - r.left;
          const offset = c.offsetWidth / 2 + 24;
          xTo(px + offset + c.offsetWidth / 2 > r.width ? px - offset : px + offset);
          yTo(e.clientY - r.top);
          const row = (e.target as Element).closest<HTMLElement>("[data-preview]");
          const index = row ? Number(row.dataset.preview) : -1;
          setActive(index);
          gsap.to(c, { autoAlpha: index >= 0 ? 1 : 0, scale: index >= 0 ? 1 : 0.85, duration: 0.45, ease: "power3.out" });
        };
        const onLeave = () => {
          setActive(-1);
          gsap.to(c, { autoAlpha: 0, scale: 0.85, duration: 0.35 });
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
        return () => {
          gsap.ticker.remove(tick);
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`relative ${className}`}>
      {children}
      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none invisible absolute left-0 top-0 z-20 hidden overflow-hidden rounded-sm opacity-0 shadow-2xl shadow-black/60 md:block ${cardClassName}`}
      >
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt=""
            fill
            sizes={sizes}
            className={`object-cover transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
    </div>
  );
}
