import { BlurTitle } from "@/components/motion/BlurTitle";

/** Black → red → peach gradient band, like "HEAR IT LIVE" in the reference. */
export function CtaBand({ text, button, href }: { text: string; button: string; href: string }) {
  return (
    <section
      aria-labelledby="cta-band-title"
      className="relative flex min-h-[78svh] flex-col justify-end bg-[linear-gradient(180deg,#050505_0%,#1a0603_22%,#5c1508_42%,#c8361a_68%,#ea7a3c_86%,#f2b27a_100%)] px-gutter pb-gutter pt-40"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <BlurTitle
          id="cta-band-title"
          className="max-w-[14ch] text-[clamp(2.5rem,7vw,7rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] text-paper wdth-condensed"
        >
          {text}
        </BlurTitle>
        <a href={href} className="pill self-start bg-paper/90 text-ink hover:bg-ink hover:text-paper md:self-auto">
          {button}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
