import Image from "next/image";
import type { Project } from "@/content/types";
import type { Locale } from "@/lib/i18n";

/**
 * Cover composition built from a project's screenshots:
 * - desktop + phone: wide screenshot with the phone overlapping its corner
 * - phone + phone: two phones side by side, offset
 * - desktop + square: wide screenshot with the app icon overlapping
 */
export function ProjectVisual({ project, lang, priority = false }: { project: Project; lang: Locale; priority?: boolean }) {
  const [main, second] = project.images;

  if (main.kind === "phone") {
    return (
      <div className="relative mx-auto flex max-w-3xl items-start justify-center gap-4 md:gap-8">
        {[main, second].filter(Boolean).map((img, i) => (
          <div
            key={img.src}
            className={`relative w-[44%] max-w-[300px] overflow-hidden rounded-[1.6rem] border border-white/15 bg-ink-2 shadow-2xl shadow-black/60 md:rounded-[2.2rem] ${
              i === 1 ? "mt-[12%]" : ""
            }`}
            data-parallax={i === 1 ? "-8" : "6"}
          >
            <Image
              src={img.src}
              alt={img.alt[lang]}
              width={img.width}
              height={img.height}
              sizes="(max-width: 768px) 45vw, 300px"
              loading={priority ? "eager" : "lazy"}
              className="h-auto w-full"
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="relative overflow-hidden rounded-sm border border-white/10 shadow-2xl shadow-black/60" data-parallax="4">
        <Image
          src={main.src}
          alt={main.alt[lang]}
          width={main.width}
          height={main.height}
          sizes="(max-width: 1100px) 92vw, 1024px"
          loading={priority ? "eager" : "lazy"}
          className="h-auto w-full"
        />
      </div>
      {second && (
        <div
          data-parallax="-10"
          className={`absolute overflow-hidden border border-white/15 shadow-2xl shadow-black/70 ${
            second.kind === "phone"
              ? "-bottom-[12%] right-[3%] w-[24%] rounded-[1.2rem] md:rounded-[1.8rem]"
              : "-bottom-[10%] left-[4%] w-[22%] rounded-[22%]"
          }`}
        >
          <Image
            src={second.src}
            alt={second.alt[lang]}
            width={second.width}
            height={second.height}
            sizes="(max-width: 768px) 30vw, 260px"
            loading={priority ? "eager" : "lazy"}
            className="h-auto w-full"
          />
        </div>
      )}
    </div>
  );
}
