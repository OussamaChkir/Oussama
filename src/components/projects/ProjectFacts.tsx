import type { Dictionary, Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import { Rows } from "@/components/motion/Rows";

/** Problem, what I built, stack, role, status and links, laid out like the reference's tracklist rows. */
export function ProjectFacts({ project, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  const p = dict.projects;
  const row = "grid gap-3 border-t border-line py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] md:gap-10 md:py-7";
  const head = "label pt-1 text-mute";

  return (
    <Rows as="dl" className="mx-auto mt-14 max-w-5xl border-b border-line md:mt-20">
      <div data-row className={row}>
        <dt className={head}>{p.problem}</dt>
        <dd className="text-[clamp(1.05rem,1.4vw,1.25rem)] leading-snug">{project.problem[lang]}</dd>
      </div>
      <div data-row className={row}>
        <dt className={head}>{p.built}</dt>
        <dd>
          <ol className="divide-y divide-line">
            {project.built[lang].map((b, i) => (
              <li key={b} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 py-2.5 text-[15px] leading-snug first:pt-0 last:pb-0">
                <span className="tabular-nums text-mute">{String(i + 1).padStart(2, "0")}</span>
                <span>{b}</span>
              </li>
            ))}
          </ol>
        </dd>
      </div>
      <div data-row className={row}>
        <dt className={head}>{p.stack}</dt>
        <dd>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <li key={s} className="pill pill-tag">
                {s}
              </li>
            ))}
          </ul>
        </dd>
      </div>
      <div data-row className={`${row} md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)]`}>
        <dt className={head}>{p.role}</dt>
        <dd className="text-[15px]">{project.role[lang]}</dd>
        <dd className="text-[15px] md:text-right">
          <span className="sr-only">{p.status}: </span>
          {project.statusLabel[lang]}
          {project.platforms ? ` · ${project.platforms[lang]}` : ""}
        </dd>
      </div>
      <div data-row className={row}>
        <dt className={head}>{p.links}</dt>
        <dd className="flex flex-wrap gap-2">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="pill pill-orange">
              {l.label[lang]}
              <span aria-hidden="true">↗</span>
              <span className="sr-only">({dict.a11y.externalLink})</span>
            </a>
          ))}
        </dd>
      </div>
    </Rows>
  );
}
