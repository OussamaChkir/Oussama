import type { Dictionary } from "@/content/types";
import { companyProjects, jobs } from "@/content/experience";
import { formatPeriod, type Locale } from "@/lib/i18n";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { Rows } from "@/components/motion/Rows";
import { HoverPreview, type PreviewImage } from "@/components/motion/HoverPreview";

/** Styled like the "SPRING / SUMMER TOUR '26" table in the reference. */
export function Experience({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const e = dict.experience;
  const cols = "md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,2fr)_7rem]";

  // Screenshots for the hover preview; each row points at its image by index.
  const previews: PreviewImage[] = [];
  const previewIndex = companyProjects.map((cp) => (cp.image ? previews.push(cp.image) - 1 : -1));

  return (
    <section id="experience" aria-labelledby="experience-title" className="px-gutter pt-28 md:pt-40">
      <div className="flex items-start justify-between gap-6">
        <BlurTitle
          id="experience-title"
          className="text-[clamp(2.5rem,6.4vw,6.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em] wdth-condensed"
        >
          {e.title} <span className="text-orange">{e.titleAccent}</span>
        </BlurTitle>
        <p className="label mt-2 shrink-0 font-medium">{e.label}</p>
      </div>

      <div className="mt-12 md:mt-20">
        <div aria-hidden="true" className={`label hidden gap-4 border-b border-line pb-3 text-mute md:grid ${cols}`}>
          <span>{e.columns.period}</span>
          <span>{e.columns.company}</span>
          <span>{e.columns.role}</span>
          <span>{e.columns.focus}</span>
          <span className="text-right">{e.columns.status}</span>
        </div>
        <Rows as="ol">
          {jobs.map((job) => {
            const current = job.end === null;
            return (
              <li key={job.company} data-row className={`grid gap-x-4 gap-y-1.5 border-b border-line py-5 md:items-center md:py-6 ${cols}`}>
                <span className="text-sm font-medium uppercase tabular-nums text-mute md:text-paper">
                  {formatPeriod(job.start, job.end, lang)}
                </span>
                <span className="text-lg font-semibold leading-tight md:text-[15px] md:font-medium">{job.company}</span>
                <span className="text-[15px]">{job.role[lang]}</span>
                <span className="text-sm leading-snug text-mute">{job.focus[lang]}</span>
                <span className="mt-2 md:mt-0 md:justify-self-end">
                  <span className={`pill min-h-9 ${current ? "pill-orange" : "pill-outline text-mute"}`}>
                    {current ? e.current : e.past}
                  </span>
                </span>
              </li>
            );
          })}
        </Rows>
      </div>

      <h3 className="mt-20 text-[13px] font-medium md:mt-28">
        {"// "}
        {e.companyProjectsTitle}
      </h3>
      <HoverPreview className="mt-6" images={previews} cardClassName="h-38 w-80" sizes="320px">
        <div aria-hidden="true" className="label hidden gap-4 border-b border-line pb-3 text-mute md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,0.9fr)_minmax(0,1.2fr)]">
          <span>{e.companyProjectsColumns.project}</span>
          <span>{e.companyProjectsColumns.company}</span>
          <span>{e.companyProjectsColumns.what}</span>
          <span>{e.companyProjectsColumns.stack}</span>
          <span className="text-right">{e.companyProjectsColumns.link}</span>
        </div>
        <Rows as="ol">
          {companyProjects.map((cp, i) => (
            <li
              key={cp.name + cp.company}
              data-row
              data-preview={previewIndex[i] >= 0 ? previewIndex[i] : undefined}
              className="grid gap-x-4 gap-y-1 border-b border-line py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.6fr)_minmax(0,0.9fr)_minmax(0,1.2fr)] md:items-center"
            >
              <span className="font-medium">{cp.name}</span>
              <span className="text-[15px]">{cp.company}</span>
              <span className="text-sm text-mute">{cp.what[lang]}</span>
              <span className="text-sm text-mute">{cp.stack}</span>
              <span className="md:justify-self-end">
                {cp.link.startsWith("http") ? (
                  <a
                    href={cp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-orange focus-visible:decoration-orange"
                  >
                    {new URL(cp.link).hostname.replace(/^www\./, "")}
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">({dict.a11y.externalLink})</span>
                  </a>
                ) : (
                  <span className="text-sm text-mute">{cp.link}</span>
                )}
              </span>
            </li>
          ))}
        </Rows>
      </HoverPreview>
    </section>
  );
}
