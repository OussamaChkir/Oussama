import type { Dictionary } from "@/content/types";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { Rows } from "@/components/motion/Rows";
import { SectionHead } from "./SectionHead";

export function Skills({ dict }: { dict: Dictionary }) {
  const s = dict.skills;
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-gutter pt-28 md:pt-40">
      <SectionHead label={s.label} />
      <BlurTitle
        id="skills-title"
        className="mt-10 max-w-[16ch] text-[clamp(2.5rem,6.4vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] wdth-condensed md:mt-14"
      >
        {s.title}
      </BlurTitle>
      <Rows as="ul" className="mt-12 border-t border-line md:mt-20">
        {s.groups.map((g, i) => (
          <li key={g.title} data-row className="grid gap-4 border-b border-line py-6 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,2.6fr)] md:items-start md:py-8">
            <span className="hidden text-xs tabular-nums text-mute md:block md:pt-2">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-[clamp(1.25rem,2vw,1.75rem)] font-semibold tracking-[-0.02em]">{g.title}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li key={item} className="pill pill-tag">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </Rows>
    </section>
  );
}
