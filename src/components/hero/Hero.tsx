import type { Dictionary } from "@/content/types";
import { site } from "@/content/site";
import { HeroMotion } from "./HeroMotion";
import { HeroVisual } from "./HeroVisual";

export function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] min-h-[620px] flex-col overflow-hidden bg-ink"
    >
      <HeroVisual alt={dict.a11y.portraitAlt} />

      {/* Shade the top for the name and the bottom for the message, as in the reference. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-ink/80 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-ink via-ink/75 to-transparent" />

      <HeroMotion className="relative flex h-full flex-col px-gutter pb-gutter pt-20 md:pt-[104px]">
        <h1 id="hero-title" data-name aria-label={`${site.name}, ${dict.hero.role}`} className="text-paper">
          <span aria-hidden="true" className="flex flex-col whitespace-nowrap leading-[0.8] tracking-[-0.045em] wdth-condensed max-sm:text-[24vw] sm:flex-row sm:items-start sm:justify-between sm:text-[16.4vw]">
            <span data-split className="font-extrabold">
              {site.firstName}
            </span>
            <span data-split className="font-extralight max-sm:self-end">
              {site.lastName}
            </span>
          </span>
          <span className="sr-only">, {dict.hero.role}</span>
        </h1>

        <div data-fade className="mt-3 flex items-start justify-between gap-4 md:mt-5" aria-hidden="true">
          <span className="label font-medium">{dict.hero.role}</span>
          <span className="label font-medium">{dict.hero.location}</span>
        </div>

        <div className="flex-1" />

        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
          <p
            data-fade
            className="max-w-[34ch] text-[clamp(1.15rem,1.9vw,1.75rem)] font-medium leading-[1.15] tracking-[-0.01em] text-paper text-balance"
          >
            {dict.hero.message}
          </p>
          <div data-fade className="flex flex-wrap gap-2.5">
            <a href="#work" className="pill pill-outline">
              {dict.cta.seeWork}
            </a>
            <a href="#contact" className="pill pill-light">
              {dict.cta.startProject}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </HeroMotion>
    </section>
  );
}
