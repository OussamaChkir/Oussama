import Link from "next/link";
import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { projects } from "@/content/projects";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { HoverPreview } from "@/components/motion/HoverPreview";
import { Rows } from "@/components/motion/Rows";
import { Parallax } from "@/components/motion/Parallax";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ProjectFacts } from "@/components/projects/ProjectFacts";
import { SectionHead } from "./SectionHead";

function StatusDot({ status }: { status: Project["status"] }) {
  const color = status === "development" ? "bg-peach" : "bg-orange";
  return <span aria-hidden="true" className={`inline-block size-1.5 rounded-full ${color}`} />;
}

export function Projects({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const p = dict.projects;
  return (
    <section id="work" aria-labelledby="work-title" className="px-gutter pt-28 md:pt-40">
      <SectionHead label={p.label} aside={p.aside} />
      <BlurTitle
        id="work-title"
        className="mt-10 text-[clamp(3rem,11vw,11rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em] wdth-condensed md:mt-16"
      >
        {p.title}
      </BlurTitle>

      {/* Index table with the floating image preview from the reference's tour-date table */}
      <HoverPreview
        className="mt-12 md:mt-20"
        images={projects.map((pr) => ({ src: pr.images[0].src, width: pr.images[0].width, height: pr.images[0].height }))}
      >
        <div className="label hidden grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)] gap-4 border-t border-line py-3 text-mute md:grid" aria-hidden="true">
          <span>{p.columns.index}</span>
          <span>{p.columns.project}</span>
          <span>{p.columns.type}</span>
          <span className="text-right">{p.columns.status}</span>
        </div>
        <Rows as="ol" className="border-b border-line">

          {projects.map((pr, i) => (
            <li key={pr.slug} data-row data-preview={i} className="border-t border-line">
              <a
                href={`#project-${pr.slug}`}
                className="group grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-1 py-5 md:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:gap-4 md:py-6"
              >
                <span className="text-xs tabular-nums text-mute">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.5rem,3vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                  {pr.name}
                </span>
                <span className="col-start-2 text-sm text-mute md:col-start-auto md:text-[15px] md:text-paper">{pr.type[lang]}</span>
                <span className="col-start-2 flex items-center gap-2 text-sm md:col-start-auto md:justify-end">
                  <StatusDot status={pr.status} />
                  {pr.statusLabel[lang]}
                </span>
              </a>
            </li>
          ))}
        </Rows>
      </HoverPreview>

      <div className="mt-24 space-y-32 md:mt-40 md:space-y-48">
        {projects.map((pr, i) => (
          <article key={pr.slug} id={`project-${pr.slug}`} aria-labelledby={`project-${pr.slug}-title`} className="scroll-mt-20">
            <SectionHead label={`// ${String(i + 1).padStart(2, "0")} · ${pr.type[lang]}`} aside={pr.statusLabel[lang]} />
            <BlurTitle
              as="h3"
              id={`project-${pr.slug}-title`}
              className="mt-8 text-center text-[clamp(3.5rem,15vw,15rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] wdth-condensed md:mt-12"
              stagger={0.06}
            >
              {pr.name}
            </BlurTitle>

            <Parallax className="relative z-10 -mt-[0.5em] pb-[8%] md:-mt-10">
              <ProjectVisual project={pr} lang={lang} />
            </Parallax>

            <p className="mx-auto mt-10 max-w-[46ch] text-center text-[clamp(1.05rem,1.5vw,1.3rem)] leading-snug text-paper text-balance md:mt-16">
              {pr.summary[lang]}
            </p>

            <ProjectFacts project={pr} lang={lang} dict={dict} />

            <div className="mt-10 flex justify-center">
              <Link href={`/${lang}/work/${pr.slug}`} className="pill pill-light">
                {p.readCase}
                <span aria-hidden="true">→</span>
                <span className="sr-only">: {pr.name}</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
