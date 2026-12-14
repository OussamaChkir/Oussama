"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Small grey dot that follows the pointer, as in the reference video.
 * Only on devices with a precise pointer and when motion is allowed.
 * It grows into a ring over links and buttons.
 */
export function Cursor() {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches || !outer.current || !inner.current) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    const el = outer.current;
    const dot = inner.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    let visible = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!visible) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const onOver = (e: PointerEvent) => {
      const interactive = (e.target as Element | null)?.closest("a, button, [role='button'], label, select, [data-cursor='hover']");
      gsap.to(dot, {
        scale: interactive ? 3.2 : 1,
        backgroundColor: interactive ? "rgba(255,255,255,0.08)" : "rgba(200,200,200,0.75)",
        borderColor: interactive ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.5)",
        duration: 0.35,
        ease: "power3.out",
      });
    };
    const onLeave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.2 });
      visible = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={outer}
      aria-hidden="true"
      className="pointer-events-none invisible fixed left-0 top-0 z-[150] opacity-0"
    >
      <div
        ref={inner}
        className="-ml-1.5 -mt-1.5 size-3 rounded-full border border-white/50 bg-[rgba(200,200,200,0.75)] will-change-transform"
      />
    </div>
  );
}
