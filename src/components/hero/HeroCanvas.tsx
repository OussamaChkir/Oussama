"use client";

import { useEffect, useRef } from "react";
import { Flowmap, Mesh, Program, Renderer, Texture, Triangle, Vec2 } from "ogl";

interface Props {
  /** Element whose box the canvas covers (the hero visual wrapper). */
  container: HTMLElement;
  /** The box the portrait is drawn in (object-contain, bottom-aligned). */
  portraitBox: HTMLElement;
  bgSrc: string;
  bgSize: { width: number; height: number };
  portraitSrc: string;
  portraitSize: { width: number; height: number };
  onReady: () => void;
}

const vertex = /* glsl */ `
  attribute vec2 uv;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

// Redraws the background and the portrait exactly where the static images sit,
// then bends both with the cursor's flowmap and splits the colour channels,
// like the liquid smear on the face in the reference.
const fragment = /* glsl */ `
  precision highp float;
  uniform sampler2D tBg;
  uniform sampler2D tFg;
  uniform sampler2D tFlow;
  uniform vec4 uBgRect;
  uniform vec4 uFgRect;
  uniform float uTime;
  varying vec2 vUv;

  vec3 bg(vec2 uv) {
    vec2 p = (uv - uBgRect.xy) / uBgRect.zw;
    // slow drift so the light streaks feel alive
    p.y += sin(p.x * 5.0 + uTime * 0.35) * 0.004;
    p.x += sin(p.y * 4.0 + uTime * 0.25) * 0.003;
    return texture2D(tBg, p).rgb;
  }

  vec4 fg(vec2 uv) {
    vec2 p = (uv - uFgRect.xy) / uFgRect.zw;
    if (p.x < 0.0 || p.y < 0.0 || p.x > 1.0 || p.y > 1.0) return vec4(0.0);
    return texture2D(tFg, p);
  }

  vec3 scene(vec2 uv) {
    vec4 f = fg(uv);
    return mix(bg(uv), f.rgb, f.a);
  }

  void main() {
    vec3 flow = texture2D(tFlow, vUv).rgb;
    vec2 d = flow.xy * flow.z;
    vec2 uv = vUv - d * 0.075;
    vec2 split = d * 0.018;
    vec3 col;
    col.r = scene(uv + split).r;
    col.g = scene(uv).g;
    col.b = scene(uv - split).b;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export default function HeroCanvas({
  container,
  portraitBox,
  bgSrc,
  bgSize,
  portraitSrc,
  portraitSize,
  onReady,
}: Props) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let running = false;
    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio, 1.5), alpha: false, antialias: false });
    const gl = renderer.gl;
    gl.clearColor(0.02, 0.02, 0.02, 1);
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    host.current?.appendChild(canvas);

    const flowmap = new Flowmap(gl, { falloff: 0.22, dissipation: 0.95, alpha: 0.9 });
    const tBg = new Texture(gl, { generateMipmaps: false });
    const tFg = new Texture(gl, { generateMipmaps: false });
    const program = new Program(gl, {
      vertex,
      fragment,
      uniforms: {
        tBg: { value: tBg },
        tFg: { value: tFg },
        tFlow: flowmap.uniform,
        uBgRect: { value: [0, 0, 1, 1] },
        uFgRect: { value: [0, 0, 1, 1] },
        uTime: { value: 0 },
      },
    });
    const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

    // Layout: mirror object-cover (background) and object-contain bottom (portrait) in UV space.
    const layout = () => {
      const c = container.getBoundingClientRect();
      const W = c.width;
      const H = c.height;
      renderer.setSize(W, H);
      flowmap.aspect = W / H;

      const s = Math.max(W / bgSize.width, H / bgSize.height);
      const bw = bgSize.width * s;
      const bh = bgSize.height * s;
      const bx = (W - bw) / 2;
      const by = (H - bh) / 2;
      program.uniforms.uBgRect.value = [bx / W, 1 - (by + bh) / H, bw / W, bh / H];

      const p = portraitBox.getBoundingClientRect();
      const ar = portraitSize.width / portraitSize.height;
      let pw = p.width;
      let ph = p.width / ar;
      if (ph > p.height) {
        ph = p.height;
        pw = p.height * ar;
      }
      const px = p.left - c.left + (p.width - pw) / 2;
      const py = p.top - c.top + (p.height - ph); // bottom-aligned
      program.uniforms.uFgRect.value = [px / W, 1 - (py + ph) / H, pw / W, ph / H];
    };

    // Pointer → flowmap
    const mouse = new Vec2(-1, -1);
    const velocity = new Vec2();
    const lastMouse = new Vec2();
    let lastTime = 0;
    let moved = false;
    const onMove = (e: PointerEvent) => {
      const c = container.getBoundingClientRect();
      const x = e.clientX - c.left;
      const y = e.clientY - c.top;
      if (x < 0 || y < 0 || x > c.width || y > c.height) return;
      mouse.set(x / c.width, 1 - y / c.height);
      const now = performance.now();
      if (!lastTime) {
        lastTime = now;
        lastMouse.set(x, y);
      }
      const dt = Math.max(14, now - lastTime);
      velocity.set((x - lastMouse.x) / dt, (y - lastMouse.y) / dt);
      lastMouse.set(x, y);
      lastTime = now;
      moved = true;
    };

    const frame = (t: number) => {
      if (!running) return;
      raf = requestAnimationFrame(frame);
      if (!moved) {
        mouse.set(-1, -1);
        velocity.set(0, 0);
      }
      moved = false;
      flowmap.mouse.copy(mouse);
      flowmap.velocity.lerp(velocity, velocity.len() ? 0.5 : 0.1);
      flowmap.update();
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    };

    const start = () => {
      if (running || disposed) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // Only render while the hero is on screen and the tab is visible.
    let inView = false;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    const onVisibility = () => (document.hidden ? stop() : inView && start());
    const ro = new ResizeObserver(layout);

    Promise.all([loadImage(bgSrc), loadImage(portraitSrc)])
      .then(([bgImg, fgImg]) => {
        if (disposed) return;
        tBg.image = bgImg;
        tFg.image = fgImg;
        layout();
        renderer.render({ scene: mesh });
        ro.observe(container);
        io.observe(container);
        window.addEventListener("pointermove", onMove, { passive: true });
        document.addEventListener("visibilitychange", onVisibility);
        // Give the GPU one frame to upload textures before showing the canvas.
        requestAnimationFrame(() => !disposed && onReady());
      })
      .catch(() => {
        /* Keep the static images if anything fails. */
      });

    return () => {
      disposed = true;
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [container, portraitBox, bgSrc, bgSize, portraitSrc, portraitSize, onReady]);

  return <div ref={host} aria-hidden="true" className="absolute inset-0" />;
}
