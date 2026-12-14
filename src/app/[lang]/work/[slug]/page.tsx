import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { getDictionary, hasLocale, locales } from "@/lib/i18n";
import { alternatesFor, jsonLdString, projectJsonLd } from "@/lib/seo";
import { BlurTitle } from "@/components/motion/BlurTitle";
import { Parallax } from "@/components/motion/Parallax";
import { Rows } from "@/components/motion/Rows";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ProjectFacts } from "@/components/projects/ProjectFacts";
import { SectionHead } from "@/components/sections/SectionHead";
import { CtaBand } from "@/components/sections/CtaBand";

/**
 * The whole page depends on the slug, and every slug is prerendered, so there is no
 * useful shared App Shell. Blocking keeps a real 404 status for unknown slugs
 * (a Suspense-wrapped page would stream a 200 with noindex instead).
 */
export const instant = false;

export async function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  const title = `${project.name} · ${project.type[lang]}`;
  return {
    title,
    description: project.summary[lang],
    alternates: alternatesFor(lang, `/work/${slug}`),
    openGraph: { title, description: project.summary[lang], type: "article" },
    twitter: { title, description: project.summary[lang] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = getDictionary(lang);
  const p = dict.projects;
  const index = projects.findIndex((x) => x.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const jsonLd = projectJsonLd(lang, slug);

  return (
    <>
      {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />}
      <main id="main" tabIndex={-1} className="outline-none">
        <article className="px-gutter pt-28 md:pt-36">
          <nav aria-label="Breadcrumb" className="mb-10">
            <Link href={`/${lang}#work`} className="label link-line text-mute hover:text-paper">
              ← {p.backToWork}
            </Link>
          </nav>
          <SectionHead
            label={`// ${String(index + 1).padStart(2, "0")} · ${project.type[lang]}`}
            aside={project.statusLabel[lang]}
          />
          <BlurTitle
            as="h1"
            intro
            className="mt-8 text-center text-[clamp(3.5rem,16vw,16rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] wdth-condensed md:mt-12"
            stagger={0.06}
          >
            {project.name}
          </BlurTitle>

          <Parallax className="relative z-10 -mt-[0.4em] pb-[8%] md:-mt-10">
            <ProjectVisual project={project} lang={lang} priority />
          </Parallax>

          <p className="mx-auto mt-10 max-w-[46ch] text-center text-[clamp(1.15rem,1.8vw,1.5rem)] leading-snug text-balance md:mt-16">
            {project.summary[lang]}
          </p>

          <ProjectFacts project={project} lang={lang} dict={dict} />

          <section aria-labelledby="gallery-title" className="mt-24 md:mt-36">
            <h2 id="gallery-title" className="text-[13px] font-medium">
              {"// "}
              {p.gallery}
            </h2>
            <Rows className="mt-8 grid items-start gap-6 md:grid-cols-2">
              {project.images.map((img) => (
                <figure
                  key={img.src}
                  data-row
                  className={`overflow-hidden border border-white/10 bg-ink-2 ${
                    img.kind === "phone"
                      ? "mx-auto w-full max-w-[340px] rounded-[2rem]"
                      : img.kind === "square"
                        ? "mx-auto w-full max-w-[420px] rounded-[18%]"
                        : "rounded-sm md:col-span-2"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt[lang]}
                    width={img.width}
                    height={img.height}
                    sizes={img.kind === "desktop" ? "(max-width: 1100px) 92vw, 1100px" : "340px"}
                    className="h-auto w-full"
                  />
                </figure>
              ))}
            </Rows>
          </section>

          <nav aria-label={p.nextProject} className="mt-28 border-t border-line pt-8 md:mt-40">
            <p className="label text-mute">{p.nextProject}</p>
            <Link
              href={`/${lang}/work/${next.slug}`}
              className="group mt-4 flex items-end justify-between gap-6 text-[clamp(3rem,12vw,12rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] wdth-condensed"
            >
              <span className="transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:translate-x-4">{next.name}</span>
              <span aria-hidden="true" className="text-orange">
                →
              </span>
            </Link>
          </nav>
        </article>

        <div className="mt-28 md:mt-40">
          <CtaBand text={dict.ctaBand.text} button={dict.cta.startProject} href={`/${lang}#contact`} />
        </div>
      </main>
    </>
  );
}
