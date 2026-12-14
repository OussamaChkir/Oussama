import type { Dictionary } from "@/content/types";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { Rows } from "@/components/motion/Rows";
import { SectionHead } from "./SectionHead";
import { ServiceRow } from "./ServiceRow";

/** Styled like the tracklist in the reference: numbered rows, thin dividers, rows open to show details. */
export function Services({ dict }: { dict: Dictionary }) {
  const s = dict.services;
  return (
    <section id="services" aria-labelledby="services-title" className="relative px-gutter pb-10 pt-24 md:pt-32">
      <SectionHead label={s.label} aside={s.aside} />
      <BlurTitle
        id="services-title"
        className="mt-10 text-[clamp(2.75rem,8.5vw,8.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] wdth-condensed md:mt-16"
      >
        {s.title}
      </BlurTitle>

      <Rows as="ol" className="mt-12 border-t border-line md:mt-20">
        {s.items.map((item, i) => (
          <li key={item.id} data-row className="border-b border-line">
            <ServiceRow
              index={i + 1}
              item={item}
              includesLabel={s.includesLabel}
              stackLabel={s.stackLabel}
              defaultOpen={i === 0}
            />
          </li>
        ))}
      </Rows>
    </section>
  );
}
