import type { Dictionary } from "@/content/types";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { LinesReveal } from "@/components/motion/LinesReveal";
import { Rows } from "@/components/motion/Rows";
import { SectionHead } from "./SectionHead";

export function About({ dict }: { dict: Dictionary }) {
  const a = dict.about;
  return (
    <section id="about" aria-labelledby="about-title" className="px-gutter pt-28 md:pt-40">
      <SectionHead label={a.label} />
      <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <BlurTitle
            id="about-title"
            className="text-[clamp(2.5rem,6.4vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] wdth-condensed"
          >
            {a.title}
          </BlurTitle>
          <div className="mt-10 space-y-6 md:mt-14">
            {a.story.map((para, i) => (
              <LinesReveal
                key={i}
                className={
                  i === 0
                    ? "text-[clamp(1.5rem,2.6vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em]"
                    : "max-w-[52ch] text-[clamp(1.05rem,1.35vw,1.2rem)] leading-snug text-paper/85"
                }
                scrub={i === 0}
              >
                {para}
              </LinesReveal>
            ))}
          </div>
        </div>

        <Rows className="self-end">
          <dl className="border-t border-line">
          <div data-row className="grid gap-2 border-b border-line py-6">
            <dt className="label text-mute">{a.educationLabel}</dt>
            <dd>
              <span className="block text-lg font-semibold leading-tight">{a.education.degree}</span>
              <span className="mt-1 block text-[15px] text-mute">
                {a.education.school} · {a.education.year}
              </span>
            </dd>
          </div>
          <div data-row className="grid gap-2 border-b border-line py-6">
            <dt className="label text-mute">{a.languagesLabel}</dt>
            <dd>
              <ul className="divide-y divide-line">
                {a.languages.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4 py-2 text-[15px]">
                    <span>{l.name}</span>
                    <span className="text-mute">{l.level}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          </dl>
          <p data-row className="py-6 text-[15px] leading-snug text-mute">
            {a.workStyle}
          </p>
        </Rows>
      </div>
    </section>
  );
}
