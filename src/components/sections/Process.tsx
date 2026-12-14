import type { Dictionary } from "@/content/types";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { Rows } from "@/components/motion/Rows";
import { SectionHead } from "./SectionHead";

export function Process({ dict }: { dict: Dictionary }) {
  const p = dict.process;
  return (
    <section id="process" aria-labelledby="process-title" className="px-gutter pt-28 md:pt-40">
      <SectionHead label={p.label} />
      <BlurTitle
        id="process-title"
        className="mt-10 text-[clamp(2.5rem,6.4vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] wdth-condensed md:mt-14"
      >
        {p.title}
      </BlurTitle>
      <Rows as="ol" className="mt-12 grid border-t border-line md:mt-20 md:grid-cols-2 lg:grid-cols-4">
        {p.steps.map((step, i) => (
          <li
            key={step.title}
            data-row
            className="flex flex-col gap-4 border-b border-line py-8 md:min-h-[22rem] md:border-r md:px-6 md:first:pl-0 lg:border-b-0 lg:[&:last-child]:border-r-0"
          >
            <span className="text-[clamp(4rem,7vw,6.5rem)] font-extralight leading-none tracking-[-0.05em] text-orange tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-auto text-[clamp(1.35rem,2vw,1.75rem)] font-semibold tracking-[-0.02em]">{step.title}</h3>
            <p className="max-w-[34ch] text-[15px] leading-snug text-mute">{step.text}</p>
          </li>
        ))}
      </Rows>
    </section>
  );
}
