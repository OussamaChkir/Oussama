import type { Dictionary } from "@/content/types";
import { LinesReveal } from "@/components/motion/LinesReveal";
import { Rows } from "@/components/motion/Rows";
import { SectionHead } from "./SectionHead";

export function Statement({ dict }: { dict: Dictionary }) {
  const s = dict.statement;
  return (
    <section aria-label={s.label.replace("// ", "")} className="px-gutter pb-24 pt-10 md:pb-36 md:pt-14">
      <SectionHead label={s.label} />
      <LinesReveal className="mt-14 max-w-[22ch] text-[clamp(2rem,5.2vw,5.25rem)] font-medium leading-[1.02] tracking-[-0.035em] wdth-semi md:mt-24 md:max-w-none">
        {s.text}
      </LinesReveal>
      <Rows className="mt-20 grid gap-10 md:mt-32 md:grid-cols-2 md:items-end">
        <p data-row className="max-w-[44ch] text-[15px] leading-snug text-mute">
          {s.sub}
        </p>
        <div data-row className="md:text-right">
          <p className="label mb-3 text-mute">{s.tagsLabel}</p>
          <ul className="flex flex-wrap gap-1.5 md:justify-end">
            {s.tags.map((t) => (
              <li key={t} className="pill pill-tag">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Rows>
    </section>
  );
}
