"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { MQ, gsap, useGSAP } from "@/lib/gsap";
import { site } from "@/content/site";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

const bgSize = { width: 2400, height: 1500 };
const portraitSize = { width: site.portrait.width, height: site.portrait.height };

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The portrait over the light streaks. Static images render first (fast LCP,
 * works everywhere). On desktop with motion allowed, a WebGL layer loads after
 * the page is idle and adds the cursor-driven liquid distortion.
 */
export function HeroVisual({ alt }: { alt: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [wrapEl, setWrapEl] = useState<HTMLDivElement | null>(null);
  const [portraitEl, setPortraitEl] = useState<HTMLDivElement | null>(null);
  const wrapRef = useCallback((node: HTMLDivElement | null) => {
    wrap.current = node;
    setWrapEl(node);
  }, []);
  const [enableGL, setEnableGL] = useState(false);
  const [glReady, setGlReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MQ.desktopMotion);
    if (!mq.matches || !webglAvailable()) return;
    let idle = 0;
    const kick = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => setEnableGL(true)) as number;
    };
    if (document.readyState === "complete") kick();
    else window.addEventListener("load", kick, { once: true });
    return () => {
      window.removeEventListener("load", kick);
      window.cancelIdleCallback?.(idle);
    };
  }, []);

  // Gentle parallax as the hero scrolls away.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to(wrap.current, {
          yPercent: 12,
          scale: 1.04,
          ease: "none",
          scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: wrap },
  );

  const onReady = useCallback(() => setGlReady(true), []);

  return (
    <div ref={wrapRef} className="absolute inset-0 -z-10 origin-top overflow-hidden will-change-transform">
      <Image
        src={site.heroBackground}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className="object-cover"
      />
      <div
        ref={setPortraitEl}
        className="absolute bottom-0 left-1/2 aspect-[9/8] h-[64%] -translate-x-1/2 sm:h-[78%] md:h-[88%]"
      >
        <Image
          src={site.portrait.src}
          alt={alt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 640px) 150vw, (max-width: 1024px) 110vw, 75vw"
          quality={85}
          className="object-contain object-bottom"
        />
      </div>
      {enableGL && wrapEl && portraitEl && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${glReady ? "opacity-100" : "opacity-0"}`}>
          <HeroCanvas
            container={wrapEl}
            portraitBox={portraitEl}
            bgSrc={site.heroBackground}
            bgSize={bgSize}
            portraitSrc={site.portrait.src}
            portraitSize={portraitSize}
            onReady={onReady}
          />
        </div>
      )}
    </div>
  );
}
